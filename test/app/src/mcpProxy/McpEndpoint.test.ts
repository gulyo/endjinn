import type { MessageEnvelope } from "@endjinn/courier-network";
import { CommandType, MessageType } from "@endjinn/interface";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { afterEach, describe, expect, it } from "vitest";
import { createMessage, postMessage, readLine, startProxy, TEST_STRUCTURE } from "../support";

const textOf = (result: Awaited<ReturnType<Client["callTool"]>>): unknown => {
	const [content] = result.content as { text: string }[];
	return JSON.parse(content.text) as unknown;
};

describe("mcpProxy MCP endpoint", () => {
	let running: Awaited<ReturnType<typeof startProxy>> | undefined;
	let client: Client | undefined;

	const connect = async () => {
		running = await startProxy();
		client = new Client({ name: "test-client", version: "0.0.0" });
		await client.connect(new StreamableHTTPClientTransport(new URL(`${running.baseUrl}/mcp`)));
		return { client, running };
	};

	afterEach(async () => {
		await client?.close();
		await running?.close();
		client = running = undefined;
	});

	it("offers the Engine tools", async () => {
		const { client } = await connect();
		const { tools } = await client.listTools();
		expect(tools.map(({ name }) => name).sort()).toEqual([
			"get_structure",
			"list_engines",
			"next_messages",
			"send_commands",
		]);
	});

	it("lists the connected Engines and returns their Messages", async () => {
		const { client, running } = await connect();
		await postMessage(running.baseUrl, createMessage("e1"));
		const engines = textOf(await client.callTool({ name: "list_engines", arguments: {} })) as { engineId: string }[];
		expect(engines.map(({ engineId }) => engineId)).toEqual(["e1"]);
		const messages = textOf(
			await client.callTool({ name: "next_messages", arguments: { engineId: "e1", waitMs: 0 } }),
		) as { type: string }[];
		expect(messages.map(({ type }) => type)).toEqual([MessageType.SYSTEM_INIT]);
	});

	it("fills in the Command header and queues the Commands for a plain HTTP Courier", async () => {
		const { client, running } = await connect();
		await postMessage(running.baseUrl, createMessage("e1"));
		const result = textOf(
			await client.callTool({
				name: "send_commands",
				arguments: { engineId: "e1", commands: [{ type: CommandType.DELETE_RENDERABLE, path: ["a"] }] },
			}),
		);
		expect(result).toEqual({ count: 1, delivery: "queued" });
		const envelope = (await (await postMessage(running.baseUrl, createMessage("e1"))).json()) as MessageEnvelope;
		expect(envelope.commands[0]).toMatchObject({ type: CommandType.DELETE_RENDERABLE, path: ["a"] });
		expect(envelope.commands[0].pUid).toBeTypeOf("string");
	});

	it("asks a streaming Engine for its structure and serves it", async () => {
		const { client, running } = await connect();
		const response = await postMessage(running.baseUrl, createMessage("e1"), true);
		const reader = (response.body as ReadableStream<Uint8Array>).getReader();
		const pending = client.callTool({ name: "get_structure", arguments: { engineId: "e1", waitMs: 5000 } });
		const envelope = (await readLine(reader)) as MessageEnvelope;
		expect(envelope.commands.map(({ type }) => type)).toEqual([CommandType.REQUEST_STRUCTURE]);
		const structureMessage = createMessage("e1", {
			type: MessageType.SYSTEM_STRUCTURE,
			structure: TEST_STRUCTURE,
		} as never);
		await (await postMessage(running.baseUrl, structureMessage, true)).body?.cancel();
		expect(textOf(await pending)).toEqual(TEST_STRUCTURE);
		const resource = await client.readResource({ uri: "endjinn://engine/e1/structure" });
		expect(JSON.parse((resource.contents[0] as { text: string }).text)).toEqual(TEST_STRUCTURE);
	});

	it("reports an unknown Engine as a tool error", async () => {
		const { client } = await connect();
		const result = await client.callTool({ name: "next_messages", arguments: { engineId: "nope", waitMs: 0 } });
		expect(result.isError).toBe(true);
	});
});
