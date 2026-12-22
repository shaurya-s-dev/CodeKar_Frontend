"""Stage the local compilers without changing permissions on installed programs."""
import os, shutil, sys, subprocess
from pathlib import Path

root=Path(os.environ["LOCALAPPDATA"])/"CodeKar"/"toolchain-v1"
py=Path(sys.executable).parent
gcc=Path(shutil.which("g++.exe")).parent.parent
root.mkdir(parents=True,exist_ok=True)
subprocess.run(["icacls",str(root),"/grant","*S-1-15-2-1:(OI)(CI)RX"],check=True)

def copy(src,dest,*patterns):
    for pattern in patterns:
        for f in src.glob(pattern):
            to=root/dest/f.name
            to.parent.mkdir(parents=True,exist_ok=True)
            if f.is_dir():
                shutil.copytree(f,to,dirs_exist_ok=True,ignore=shutil.ignore_patterns("site-packages","__pycache__","test","tests","*.pyc"))
            elif not to.exists():shutil.copyfile(f,to)

copy(py,"python","python.exe","*.dll","Lib","DLLs")
copy(gcc/"bin","bin","gcc.exe","g++.exe","as.exe","ld.exe","*.dll")
copy(gcc/"lib","lib","gcc","*.a","*.o")
copy(gcc,"","include","x86_64-w64-mingw32")
print("Staged",root)
