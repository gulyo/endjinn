import { CommandType } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { RelayPortName } from "../enumerable";
import { PANEL_LOG_ELEMENT_ID, PanelConnection, PanelLogView } from "../panel";

const list = document.getElementById(PANEL_LOG_ELEMENT_ID);
if (list) {
	const view = new PanelLogView(list);
	const connection = new PanelConnection(
		() => chrome.runtime.connect({ name: RelayPortName.PANEL }),
		chrome.devtools.inspectedWindow.tabId,
	);
	connection.onMessage((message) => {
		view.append(message);
	});
	connection.request([{ ...commandHeader(), type: CommandType.REQUEST_STRUCTURE }]);
}
