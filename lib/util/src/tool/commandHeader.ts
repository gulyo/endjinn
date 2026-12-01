import { generatePUid } from "./generatePUid";
import type { CommandFrame } from "@endjinn/interface";

export const commandHeader = () =>
	({
		pUid: generatePUid(),
		timestamp: Date.now(),
	}) satisfies Pick<CommandFrame, "pUid" | "timestamp">;
