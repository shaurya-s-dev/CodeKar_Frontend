"""Local Windows runner. All child processes start suspended inside an AppContainer."""
import ctypes as ct
import os, subprocess, shutil, time, uuid, tempfile
from pathlib import Path
from ctypes import wintypes as w
import win32job as job
TOOLS=Path(os.environ["LOCALAPPDATA"])/"CodeKar"/"toolchain-v1"

kernel=ct.WinDLL("kernel32",use_last_error=True)
class Startup(ct.Structure):
    _fields_=[("cb",w.DWORD),("strings",w.LPWSTR*3),("coords",w.DWORD*7),
              ("flags",w.DWORD),("show",w.WORD),("size",w.WORD),("reserved",w.LPVOID),
              ("stdin",w.HANDLE),("stdout",w.HANDLE),("stderr",w.HANDLE),("attributes",w.LPVOID)]
class Process(ct.Structure):
    _fields_=[("process",w.HANDLE),("thread",w.HANDLE),("pid",w.DWORD),("tid",w.DWORD)]
class Capabilities(ct.Structure):
    _fields_=[("sid",w.LPVOID),("caps",w.LPVOID),("count",w.DWORD),("reserved",w.DWORD)]

def check(result):
    if not result: raise ct.WinError(ct.get_last_error())

def grant(directory):
    sid=w.LPVOID()
    name="CodeKar."+uuid.uuid4().hex
    hr=ct.windll.userenv.CreateAppContainerProfile(name,name,name,None,0,ct.byref(sid))
    import atexit
    if hr: raise OSError(hr)
    atexit.register(ct.windll.userenv.DeleteAppContainerProfile,name)
    text=w.LPWSTR()
    check(ct.windll.advapi32.ConvertSidToStringSidW(sid,ct.byref(text)))
    try:
        subprocess.run(["icacls",str(directory),"/grant","*"+text.value+":(OI)(CI)M","/setintegritylevel","(OI)(CI)L"],check=True,stdout=subprocess.DEVNULL)
    finally:kernel.LocalFree(text)
    return sid

def run(directory,sid,cmd,timeout,compile=False):
    exe=shutil.which(cmd[0])
    if cmd[0] in ("gcc","g++","python"):
        exe=str(TOOLS/("python" if cmd[0]=="python" else "bin")/(cmd[0]+".exe"))
    if not exe:raise OSError(cmd[0]+" unavailable")
    env={"SystemRoot":os.environ["SystemRoot"],"TEMP":str(directory),"TMP":str(directory),
         "PATH":str(Path(exe).parent)+";"+str(TOOLS/"bin")+";"+os.environ["SystemRoot"]+r"\System32"}
    env.update({k:os.environ[k] for k in ("USERPROFILE","LOCALAPPDATA","APPDATA","SystemDrive","USERNAME","windir","ProgramData")})
    block=ct.create_unicode_buffer("\0".join(k+"="+v for k,v in sorted(env.items()))+"\0")
    limits=job.CreateJobObject(None,"CodeKar-"+uuid.uuid4().hex)
    kind=job.JobObjectExtendedLimitInformation
    info=job.QueryInformationJobObject(limits,kind)
    info["BasicLimitInformation"].update(ActiveProcessLimit=8 if compile else 1,
        LimitFlags=job.JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE|job.JOB_OBJECT_LIMIT_ACTIVE_PROCESS|job.JOB_OBJECT_LIMIT_JOB_MEMORY)
    info["JobMemoryLimit"]=(768 if compile else 256)*1024*1024
    job.SetInformationJobObject(limits,kind,info)
    si=Startup(cb=ct.sizeof(Startup),flags=0x100)
    size=ct.c_size_t()
    init=kernel.InitializeProcThreadAttributeList
    init(None,2,0,ct.byref(size))
    attrs=ct.create_string_buffer(size.value)
    check(init(attrs,2,0,ct.byref(size)))
    si.attributes=ct.addressof(attrs)
    caps=Capabilities(sid)
    read,write=os.pipe()
    import msvcrt
    null=os.open(os.devnull,os.O_RDONLY)
    for fd in [null,write]:os.set_inheritable(fd,True)
    si.stdin=msvcrt.get_osfhandle(null)
    si.stdout=si.stderr=msvcrt.get_osfhandle(write)
    handles=(w.HANDLE*2)(si.stdin,si.stdout)
    pi=Process()
    try:
        for key,obj in [(0x20009,caps),(0x20002,handles)]:
            check(kernel.UpdateProcThreadAttribute(attrs,0,key,ct.byref(obj),ct.sizeof(obj),None,None))
        line=ct.create_unicode_buffer(subprocess.list2cmdline([exe,*cmd[1:]]))
        check(kernel.CreateProcessW(exe,line,None,None,True,0x08080404,block,str(directory),ct.byref(si),ct.byref(pi)))
        proc=w.HANDLE(pi.process)
        job.AssignProcessToJobObject(limits,pi.process)
        if kernel.ResumeThread(w.HANDLE(pi.thread))==-1: raise OSError("Resume failed")
        end=time.monotonic()+timeout
        output=bytearray()
        while True:
            done=kernel.WaitForSingleObject(proc,5)==0
            available=w.DWORD()
            check(kernel.PeekNamedPipe(w.HANDLE(msvcrt.get_osfhandle(read)),None,0,None,ct.byref(available),None))
            if available.value:output.extend(os.read(read,available.value))
            if len(output)>16384: return 1,"Output limit"
            if done:break
            if time.monotonic()>end:return -1,"Timeout"
        status=w.DWORD()
        check(kernel.GetExitCodeProcess(proc,ct.byref(status)))
        return status.value,output.decode("utf8","replace").removesuffix("\r\n").removesuffix("\n")
    finally:
        if pi.process:
            kernel.TerminateProcess(w.HANDLE(pi.process),1)
            kernel.CloseHandle(w.HANDLE(pi.thread))
            kernel.CloseHandle(w.HANDLE(pi.process))
        limits.Close()
        kernel.DeleteProcThreadAttributeList(attrs)
        for fd in (null,read,write):os.close(fd)

