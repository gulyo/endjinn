import { MessageFormatter } from "@app/devtool-extension/model";
import { MessageType } from "@endjinn/interface";
import { describe, expect, it } from "vitest";
import { createMessage } from "../support";

describe("MessageFormatter", () => {
	it("returns everything but the header and the type as payload", () => {
		const message = createMessage("e", {
			action: "send",
			type: MessageType.DATA,
			renderables: {},
		});
		expect(new MessageFormatter().payload(message)).toEqual({ action: "send", renderables: {} });
	});
});
