import "../style/panel.css";
import { ThemeDark, ThemeLight } from "@endjinn/design";
import { CommandType, type PUid } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RelayPortName } from "../enumerable";
import { PanelStore } from "../model";
import { DEVTOOLS_THEME_DARK, PANEL_ROOT_ELEMENT_ID, PanelConnection } from "../panel";
import { App } from "../presentation";

const theme = chrome.devtools.panels.themeName === DEVTOOLS_THEME_DARK ? new ThemeDark({}) : new ThemeLight({});
theme.applyToDom(document.body);

const store = new PanelStore();
const connection = new PanelConnection(
	() => chrome.runtime.connect({ name: RelayPortName.PANEL }),
	chrome.devtools.inspectedWindow.tabId,
);
connection.onMessage((message) => {
	store.receive(message);
});

const refresh = (engine?: string): void => {
	connection.request([{ ...commandHeader(), type: CommandType.REQUEST_STRUCTURE }], engine as PUid | undefined);
};

chrome.devtools.network.onNavigated.addListener(() => {
	store.clear();
});

const host = document.getElementById(PANEL_ROOT_ELEMENT_ID);
if (host) {
	createRoot(host).render(
		<StrictMode>
			<App onRefresh={refresh} store={store} />
		</StrictMode>,
	);
}
refresh();
