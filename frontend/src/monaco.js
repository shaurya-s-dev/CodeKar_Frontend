import "monaco-editor/esm/vs/basic-languages/cpp/cpp.contribution.js";
import * as monaco from "monaco-editor/esm/vs/editor/editor.api.js";
import "monaco-editor/esm/vs/basic-languages/javascript/javascript.contribution.js";
import "monaco-editor/esm/vs/basic-languages/java/java.contribution.js";
import "monaco-editor/esm/vs/basic-languages/python/python.contribution.js";
import "monaco-editor/esm/vs/editor/contrib/bracketMatching/browser/bracketMatching.js";
import "monaco-editor/esm/vs/editor/contrib/find/browser/findController.js";
import "monaco-editor/esm/vs/editor/contrib/linesOperations/browser/linesOperations.js";
self.MonacoEnvironment={getWorker:()=>new Worker(new URL("./editorWorker.js",import.meta.url),{type:"module"})};
export function mount(host,value,lang,change,save){
    const languageId=()=>lang==="JS"?"javascript":lang.toLowerCase();
    for(const [name,base,bg,line,keyword,string] of [
        ["tokyo-night","vs-dark","#0b1522","#132337","ff937c","77e2ce"],
        ["tokyo-day","vs","#fffcf7","#f6efe7","b33319","006955"]
    ])monaco.editor.defineTheme(name,{base,inherit:true,rules:[{token:"keyword",foreground:keyword},{token:"string",foreground:string}],
        colors:{"editor.background":bg,"editor.lineHighlightBackground":line,"editor.lineHighlightBorder":line,"editorCursor.foreground":"#f46646"}});
    const theme=()=>document.documentElement.dataset.theme==="light"?"tokyo-day":"tokyo-night";
    const code=monaco.editor.create(host,{
        value,language:languageId(),theme:theme(),automaticLayout:true,
        minimap:{enabled:false},lineNumbersMinChars:3,fontSize:15,lineHeight:24,padding:{top:16},wordWrap:"on",
        autoIndent:"full",tabSize:4,scrollBeyondLastLine:false,ariaLabel:"Solution code",
        fontFamily:"JetBrains Mono, Consolas, monospace",fixedOverflowWidgets:true
    });
    const observer=new MutationObserver(()=>monaco.editor.setTheme(theme()));
    observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    let syncing=false;
    code.onDidChangeModelContent(()=>{if(!syncing)change(code.getValue())});
    code.addCommand(monaco.KeyMod.CtrlCmd|monaco.KeyCode.KeyS,save);
    return {set:value=>{syncing=true;try{code.setValue(value)}finally{syncing=false}},dispose(){
        observer.disconnect();
        const model=code.getModel();
        code.dispose();
        model?.dispose();
    }};
}
