import { PANEL_PAGE, PANEL_TITLE } from "../panel";

void chrome.devtools.panels.create(PANEL_TITLE, "", PANEL_PAGE);
