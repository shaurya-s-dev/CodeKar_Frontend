import {getQuickJS} from "quickjs-emscripten";
import {isDeepStrictEqual} from "node:util";
import {bank} from "./cases.mjs";

const engine = await getQuickJS();
// A fresh WASM VM for each input. No host objects, filesystem or network APIs.
function run(code,args,deadline){
  const vm=engine.newContext();
  try{
    vm.runtime.setMemoryLimit(16*1024*1024);
    vm.runtime.setMaxStackSize(512*1024);
    vm.runtime.setInterruptHandler(()=>performance.now()>deadline);
    const result=vm.evalCode("((encode)=>{\n"+code+"\n;return encode(solve(..."+JSON.stringify(args)+"));})(JSON.stringify)");
    if(result.error){
      result.error.dispose();
      return {error:performance.now()>deadline?"TLE":"RUNTIME_ERROR"};
    }
    try {
      // Serialize inside the limited runtime, compare outside it.
      const output=vm.typeof(result.value)==="string"?vm.getString(result.value):"";
      const value=output.length && output.length<1024 ? JSON.parse(output) : undefined;
      return {value};
    }finally{result.value.dispose()}
  }finally{vm.dispose()}
}
export function grade(slug,code){
  const tests=bank[slug][2], deadline=performance.now()+1000;
  let passed=0, verdict="WRONG_ANSWER";
  for(const [args,expected] of tests){
    const {value,error}=run(code,args,deadline);
    if(error){verdict=error; break}
    if(slug==="two-sum" && Array.isArray(value))value.sort((a,b)=>a-b);
    if(isDeepStrictEqual(value,expected))passed++;
  }
  return {passed,total:tests.length,verdict:passed===tests.length?"ACCEPTED":verdict};
}
