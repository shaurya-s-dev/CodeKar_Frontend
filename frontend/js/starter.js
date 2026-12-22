import {contracts} from "./contracts.js";

// Types follow the argument order in the problem examples.
const formats={
  "two-sum":["pair","array","int"],
  "mirror-check":["bool","string"],
  "coin-change":["int","array","int"],
  "minimum-window":["string","string","string"],
  "path-exists":["bool","int","edges","int","int"],
  "tree-depth":["int","tree"]
};
const types={
  CPP:{pair:"vector<int>",array:"vector<int>",bool:"bool",string:"string",edges:"vector<vector<int>>",tree:"Node*"},
  C:{pair:"int*",array:"int*",bool:"bool",string:"char*",edges:"int (*edges)[2]",tree:"Node*"},
  JAVA:{pair:"int[]",array:"int[]",bool:"boolean",string:"String",edges:"int[][]",tree:"Node"}
};
export function starter(slug,lang){
  const {args}=contracts[slug];
  if(lang==="JS")return "function solve("+args+") {\n    \n}";
  if(lang==="PYTHON")return "def solve("+args+"):\n    pass";
  const [output,...inputs]=formats[slug];
  const java=lang==="JAVA",c=lang==="C",map=types[lang];
  const params=args.split(", ").map((name,i)=>{
    const type=inputs[i];
    if(c&&type==="array")return "int *"+name+", int length";
    if(c&&type==="edges")return "int edges[][2], int edgeCount";
    return (map[type]||type)+" "+name;
  }).join(", ");
  const heading=java?"import java.util.*;\nclass Solution {\n":c?
    "#include <stdbool.h>\n#include <stdlib.h>\n#include <string.h>\n":"#include <algorithm>\n#include <vector>\n#include <string>\n#include <unordered_map>\nusing namespace std;\n";
  const note=slug==="tree-depth"?"// Provided Node fields: int val, left and right child nodes.\n":
    c&&output==="pair"?"// Return a pointer to two indices (static or allocated).\n":"";
  const indent=java?"    ":"";
  return heading+note+indent+(java?"public static ":"")+(map[output]||output)+" solve("+params+") {\n"+indent+"    \n"+indent+"}"+(java?"\n}":"");
}
