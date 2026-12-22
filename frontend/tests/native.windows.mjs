import test from "node:test";
import assert from "node:assert/strict";
import {nativeGrade} from "../arena/native.mjs";
import {starter} from "../js/starter.js";
const solutions={
 PYTHON:"return word==word[::-1]",
 JAVA:"return new StringBuilder(word).reverse().toString().equals(word);",
 CPP:"return word==string(word.rbegin(),word.rend());",
 C:"for(int i=0;i<strlen(word)/2;i++)if(word[i]!=word[strlen(word)-1-i])return false;return true;"
};
for(const [lang,body] of Object.entries(solutions)){
 test(lang+" mirror check",()=>{
   const code=starter("mirror-check",lang).replace(lang==="PYTHON"?"pass":/    \n/,body+"\n");
   assert.equal(nativeGrade("mirror-check",lang,code).verdict,"ACCEPTED");
 });
}
test("wrong answer, compiler error, time limit",()=>{
 assert.equal(nativeGrade("mirror-check","JAVA","class Solution {}").verdict,"COMPILE_ERROR");
 assert.equal(nativeGrade("mirror-check","PYTHON","def solve(x): return False").verdict,"WRONG_ANSWER");
 assert.equal(nativeGrade("mirror-check","C","int solve(char *s){for(;;){} }").verdict,"TLE");
});
