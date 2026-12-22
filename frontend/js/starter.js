import {contracts} from "./contracts.js";

// Types follow the argument order in the problem examples.
const formats={
  "two-sum":["pair","array","int"],
  "peak-profit":["int","array"],
  "max-streak":["int","array"],
  "trap-rain":["int","array"],
  "mirror-check":["bool","string"],
  "minimum-window":["string","string","string"],
  "unique-span":["int","string"],
  "first-unique":["int","string"],
  "anagram-pair":["bool","string","string"],
  "majority-vote":["int","array"],
  "pair-diff":["int","array","int"],
  "bracket-balance":["bool","string"],
  "postfix-eval":["int","string"],
  "binary-locate":["int","array","int"],
  "insert-slot":["int","array","int"],
  "list-sum":["int","list"],
  "list-middle":["int","list"],
  "tree-depth":["int","tree"],
  "tree-sum":["int","tree"],
  "tree-max":["int","tree"],
  "coin-change":["int","array","int"],
  "step-ways":["int","int"],
  "robber-line":["int","array"],
  "jump-reach":["bool","array"],
  "edit-steps":["int","string","string"]
};
const types={
  CPP:{pair:"vector<int>",array:"vector<int>",bool:"bool",string:"string",tree:"Node*",list:"ListNode*"},
  C:{pair:"int*",array:"int*",bool:"bool",string:"char*",tree:"Node*",list:"ListNode*"},
  JAVA:{pair:"int[]",array:"int[]",bool:"boolean",string:"String",tree:"Node",list:"ListNode"}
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
    return (map[type]||type)+" "+name;
  }).join(", ");
  return (java?"public static ":"")+(map[output]||output)+" solve("+params+") {\n    \n}";
}
