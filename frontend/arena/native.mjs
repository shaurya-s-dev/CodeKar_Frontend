import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {isDeepStrictEqual} from "node:util";
import {bank} from "./cases.mjs";

function source(slug,lang,code,tests){
  if(lang==="PYTHON")return "import json as _json\n"+code+"\nfor _args in "+JSON.stringify(tests.map(t=>t[0])).replaceAll("null","None")+":\n    print(_json.dumps(solve(*_args)))\n";
  const java=lang==="JAVA", c=lang==="C";
  const tree=slug==="tree-depth";
  function node(v){
    if(!v)return java?"null":c?"NULL":"nullptr";
    const args=[v[0],node(v[1]),node(v[2])].join(",");
    return java?"new Node("+args+")":(c?"&(Node)":"new Node")+"{"+args+"}";
  }
  const calls=tests.map(([args,expected])=>{
    let declarations="";
    const params=args.map((a,i)=>{
      if(tree)return node(a);
      if(!Array.isArray(a))return JSON.stringify(a);
      const edges=slug==="path-exists";
      const value=JSON.stringify(a).replaceAll("[","{").replaceAll("]","}");
      if(java)return (edges?"new int[][]":"new int[]")+value;
      if(!c)return value;
      declarations+="int a"+i+"[]"+(edges?"[2]":"")+"="+(a.length?value:"{{0,0}}")+"; ";
      return "a"+i+","+a.length;
    }).join(",");
    const expr=(java?"Solution.":"")+"solve("+params+")";
    if(java){
      const out=Array.isArray(expected)?"java.util.Arrays.toString("+expr+")":expr;
      return "System.out.println("+out+");";
    }
    const array=Array.isArray(expected),bool=typeof expected==="boolean";
    const print=array?'printf("[%d,%d]\\n",r[0],r[1]);':bool?'puts(r?"true":"false");':
      typeof expected==="string"?"puts(r"+(c?"":".c_str()")+");":'printf("%d\\n",r);';
    return "{"+declarations+(c?(array?"int*":typeof expected==="string"?"char*":"int"):"auto")+" r="+expr+";"+print+"}";
  }).join("\n");
  if(java)return code+"\n"+(tree?"class Node{int val;Node left,right;Node(int v,Node l,Node r){val=v;left=l;right=r;}}":"")+
    "\nclass Main{public static void main(String[] args){"+calls+"}}";
  return "#include <stdio.h>\n"+(tree?"typedef struct Node {int val;struct Node *left,*right;} Node;\n":"")+code+"\nint main(void){"+calls+"return 0;}";
}
export function nativeGrade(slug,lang,code){
  const tests=bank[slug][2],total=tests.length;
  const runner=fileURLToPath(new URL("./runner.py",import.meta.url));
  const run=spawnSync("python",["-B","-E",runner],{
    input:JSON.stringify({lang,source:source(slug,lang,code,tests)}),
    encoding:"utf8",windowsHide:true,timeout:22000,maxBuffer:65536
  });
  if(run.status!==0)throw Error("Windows judge unavailable. Check the local runner setup.");
  const {verdict,output}=JSON.parse(run.stdout);
  if(verdict)return {verdict,passed:0,total};
  const lines=output.replaceAll("\r","").split("\n");
  let passed=0;
  for(const [i,[,expected]] of tests.entries()){
    try{
      const value=typeof expected==="string"&&lang!=="PYTHON"?lines[i]:JSON.parse(lines[i]);
      if(slug==="two-sum"&&Array.isArray(value))value.sort((a,b)=>a-b);
      if(isDeepStrictEqual(value,expected))passed++;
    }catch{/* missing or malformed output */}
  }
  return {passed,total,verdict:passed===total?"ACCEPTED":"WRONG_ANSWER"};
}
