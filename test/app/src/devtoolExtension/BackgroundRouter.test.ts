import { BackgroundRouter } from "@app/devtool-extension/background";
import { RelayPanelMessageKind, RelayPortName } from "@app/devtool-extension/enumerable";
import { BridgeSource } from "@endjinn/devtools";
import { describe, expect, it, vi } from "vitest";
import { FakePort } from "../support";

const TAB = 7;
const request = { commands: [], source: BridgeSource.PANEL };

const setUp = () => {
	const sendToTab = vi.fn<(tabId: number, message: unknown) => void>();
	const router = new BackgroundRouter(sendToTab);
	const content = new FakePort(RelayPortName.CONTENT, TAB);
	const panel = new FakePort(RelayPortName.PANEL);
	router.connect(content);
	router.connect(panel);
	return { content, panel, router, sendToTab };
};

describe("BackgroundRouter", () => {
	it("forwards page messages to the panels of the tab only", () => {
		const { content, panel, router } = setUp();
		const other = new FakePort(RelayPortName.PANEL);
		router.connect(other);
		panel.emitMessage({ kind: RelayPanelMessageKind.INIT, tabId: TAB });
		other.emitMessage({ kind: RelayPanelMessageKind.INIT, tabId: TAB + 1 });
		content.emitMessage({ source: BridgeSource.PAGE });
		expect(panel.posted).toEqual([{ source: BridgeSource.PAGE }]);
		expect(other.posted).toEqual([]);
	});

	it("drops page messages before a panel is bound and after it disconnected", () => {
		const { content, panel } = setUp();
		content.emitMessage({ source: BridgeSource.PAGE });
		panel.emitMessage({ kind: RelayPanelMessageKind.INIT, tabId: TAB });
		panel.emitDisconnect();
		content.emitMessage({ source: BridgeSource.PAGE });
		expect(panel.posted).toEqual([]);
	});

	it("sends panel requests to the bound tab, never before binding", () => {
		const { panel, sendToTab } = setUp();
		panel.emitMessage({ kind: RelayPanelMessageKind.REQUEST, request });
		panel.emitMessage({ kind: RelayPanelMessageKind.INIT, tabId: TAB });
		panel.emitMessage({ kind: RelayPanelMessageKind.REQUEST, request });
		expect(sendToTab.mock.calls).toEqual([[TAB, request]]);
	});

	it("ignores unknown ports and content ports without a tab", () => {
		const { router, sendToTab } = setUp();
		const unknown = new FakePort("other", TAB);
		const tabless = new FakePort(RelayPortName.CONTENT);
		router.connect(unknown);
		router.connect(tabless);
		unknown.emitMessage({ kind: RelayPanelMessageKind.REQUEST, request });
		tabless.emitMessage({ source: BridgeSource.PAGE });
		expect(sendToTab).not.toHaveBeenCalled();
	});
});
