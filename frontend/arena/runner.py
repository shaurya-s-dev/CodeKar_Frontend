import json,sys,tempfile
from pathlib import Path
from sandbox import grant,run

def grade(lang,source):
    with tempfile.TemporaryDirectory(prefix="codekar-") as directory:
        root=Path(directory)
        sid=grant(root)
        if lang=="PYTHON":
            name="solution.py"
            build=["python","-I","-S","-B","-m","py_compile",name]
            execute=["python","-I","-S","-B",name]
        elif lang=="JAVA":
            name="Main.java"
            build=["javac","-J-Xmx128m","-encoding","UTF-8","-proc:none",name]
            execute=["java","-Xmx96m","-XX:ActiveProcessorCount=1","-cp",".","Main"]
        else:
            cpp=lang=="CPP"
            name="solution.cpp" if cpp else "solution.c"
            build=["g++" if cpp else "gcc","-std=c++17" if cpp else "-std=c17",
                   "-Werror=return-type",name,"-o","solution.exe"]
            execute=[str(root/"solution.exe")]
        (root/name).write_text(source,encoding="utf8")
        status,_=run(root,sid,build,14,True)
        if status:return {"verdict":"COMPILE_ERROR"}
        status,out=run(root,sid,execute,1)
        if status:return {"verdict":"TLE" if status==-1 else "RUNTIME_ERROR"}
        return {"output":out}

print(json.dumps(grade(**json.load(sys.stdin.buffer))))
