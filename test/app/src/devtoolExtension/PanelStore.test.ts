import { ViewTab } from "@app/devtool-extension/enumerable";
import { MESSAGE_LOG_LIMIT, PanelStore, UNKNOWN_ENGINE } from "@app/devtool-extension/model";
import { BridgeSource } from "@endjinn/devtools";
import { type EngineSnapshotDto, type MessageDto, MessageType, type PUid } from "@endjinn/interface";
import { describe, expect, it, vi } from "vitest";
import { createMessage } from "../support";

const ENGINE = "engine-a";
const structure: EngineSnapshotDto = { renderables: [], renderers: [], triggers: [] };

const page = (message: MessageDto, engine: string | null = ENGINE) => ({
	engine: (engine ?? undefined) as PUid | undefined,
	message,
	source: BridgeSource.PAGE as const,
});

describe("PanelStore", () => {
	it("logs Messages per Engine and selects the first Engine", () => {
		const store = new PanelStore();
		store.receive(page(createMessage(ENGINE)));
		store.receive(page(createMessage("b"), "b"));
		store.receive(page(createMessage("x"), null));
		const { engines, selectedEngine } = store.getState();
		expect([...engines.keys()]).toEqual([ENGINE, "b", UNKNOWN_ENGINE]);
		expect(engines.get(ENGINE)?.messages).toHaveLength(1);
		expect(selectedEngine).toBe(ENGINE);
	});

	it("keeps the structure of the last SYSTEM_STRUCTURE Message", () => {
		const store = new PanelStore();
		store.receive(page(createMessage(ENGINE, { type: MessageType.SYSTEM_STRUCTURE, structure })));
		store.receive(page(createMessage(ENGINE)));
		expect(store.getState().engines.get(ENGINE)?.structure).toBe(structure);
	});

	it("keeps only the last MESSAGE_LOG_LIMIT Messages", () => {
		const store = new PanelStore();
		const messages = Array.from({ length: MESSAGE_LOG_LIMIT + 2 }, () => createMessage(ENGINE));
		messages.forEach((message) => {
			store.receive(page(message));
		});
		const kept = store.getState().engines.get(ENGINE)?.messages;
		expect(kept).toHaveLength(MESSAGE_LOG_LIMIT);
		expect(kept?.[0]).toBe(messages[2]);
	});

	it("creates a new state on every change and notifies until unsubscribed", () => {
		const store = new PanelStore();
		const listener = vi.fn();
		const unsubscribe = store.subscribe(listener);
		const before = store.getState();
		store.selectView(ViewTab.MESSAGES);
		store.setShowPayload(true);
		unsubscribe();
		store.selectEngine(ENGINE);
		expect(listener).toHaveBeenCalledTimes(2);
		expect(store.getState()).not.toBe(before);
		expect(store.getState()).toMatchObject({ selectedEngine: ENGINE, showPayload: true, view: ViewTab.MESSAGES });
	});

	it("clears the Engines but keeps the view settings", () => {
		const store = new PanelStore();
		store.receive(page(createMessage(ENGINE)));
		store.setShowPayload(true);
		store.clear();
		expect(store.getState()).toMatchObject({ selectedEngine: undefined, showPayload: true });
		expect(store.getState().engines.size).toBe(0);
	});
});
