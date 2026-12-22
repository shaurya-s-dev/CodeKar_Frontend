import {nativeGrade} from "./native.mjs";
import {bank} from "./cases.mjs";
import {readFileSync} from "node:fs";
const {slug,language,code}=JSON.parse(readFileSync(0,"utf8"));
if(!Object.hasOwn(bank,slug)||!["C","CPP","JAVA","PYTHON"].includes(language))process.exit(1);
console.log(JSON.stringify(nativeGrade(slug,language,code)));
