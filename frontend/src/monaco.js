import "monaco-editor/esm/vs/basic-languages/cpp/cpp.contribution.js";
import * as monaco from "monaco-editor/esm/vs/editor/editor.api.js";
import "monaco-editor/esm/vs/basic-languages/javascript/javascript.contribution.js";
import "monaco-editor/esm/vs/basic-languages/java/java.contribution.js";
import "monaco-editor/esm/vs/basic-languages/python/python.contribution.js";
import "monaco-editor/esm/vs/editor/contrib/bracketMatching/browser/bracketMatching.js";
import "monaco-editor/esm/vs/editor/contrib/find/browser/findController.js";
import "monaco-editor/esm/vs/editor/contrib/linesOperations/browser/linesOperations.js";
self.MonacoEnvironment={getWorker:()=>new Worker(new URL("./editorWorker.js",import.meta.url),{type:"module"})};
export function mount(host,field,lang,save){
    const languageId=()=>lang.value==="JS"?"javascript":lang.value.toLowerCase();
    const theme=()=>document.documentElement.dataset.theme==="light"?"vs":"vs-dark";
    const code=monaco.editor.create(host,{
        value:field.value,language:languageId(),theme:theme(),automaticLayout:true,
        minimap:{enabled:false},fontSize:15,lineHeight:24,padding:{top:16},wordWrap:"on",
        autoIndent:"full",tabSize:4,scrollBeyondLastLine:false,ariaLabel:"Solution code",
        fontFamily:"JetBrains Mono, Consolas, monospace",fixedOverflowWidgets:true
    });
    new MutationObserver(()=>monaco.editor.setTheme(theme())).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    code.onDidChangeModelContent(()=>{
        if(field.value===code.getValue()) return;
        field.value=code.getValue();
        field.dispatchEvent(new Event("input",{bubbles:true}));
    });
    code.addCommand(monaco.KeyMod.CtrlCmd|monaco.KeyCode.KeyS,save);
    field.hidden=true;
    return ()=>{
        const model=code.getModel();
        monaco.editor.setModelLanguage(model,languageId());
        if(model.getValue()!==field.value)code.setValue(field.value);
    };
}
