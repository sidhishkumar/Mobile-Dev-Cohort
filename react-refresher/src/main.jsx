import { createRoot } from "react-dom/client";
import React from "react";

import App from './App.jsx'
import H1 from "./H1.jsx";

// const sid =  React.createElement("h1",{ className : "title"},"Welcome to mobile dev")
let name = 'sidhish kumar'
createRoot(document.getElementById("root")).render(
  <div>
  <H1 title="heading 1"/>
  <H1 title="heading 2"/>
  <H1 title="heading 31"/>
 </div>
);
