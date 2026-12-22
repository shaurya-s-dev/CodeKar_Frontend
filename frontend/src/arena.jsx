import React from "react";
import {createRoot} from "react-dom/client";
import {flushSync} from "react-dom";
import {App} from "./App.jsx";
export {show} from "./views.jsx";

const root=createRoot(document.getElementById("app"));
export function display(page){
  flushSync(()=>root.render(<App page={page}/>));
}
display("loading");
