import {createInterface} from "node:readline";
import {handle,save} from "./arena.mjs";
const seen=new Set();
for await(const line of createInterface({input:process.stdin})){
  try{
    const {id,payload}=JSON.parse(line);
    const result=handle(id,payload);
    if(payload.action!=="stats"&&(payload.action!=="state"||result.finished&&!seen.has(result.code))){
      save();
      if(result.finished)seen.add(result.code);
    }
    console.log(JSON.stringify(result));
  }catch(error){
    console.log(JSON.stringify({error:error.message.slice(0,160)}));
  }
}
