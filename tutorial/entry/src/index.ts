import "./index.css";
import { Design, themeDtoConsole } from "@endjinn/design";

const styler = new Design(themeDtoConsole);
styler.applyToDom(document.body);

document.body.textContent = "Hello World";
