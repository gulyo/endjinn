import { logger } from "@endjinn/util";
import { vi } from "vitest";

/**
 * Silences the project logger and returns its spies (restored automatically after each test).
 */
export const silenceLogger = () => ({
	debug: vi.spyOn(logger, "debug").mockImplementation(() => undefined),
	error: vi.spyOn(logger, "error").mockImplementation(() => undefined),
	warn: vi.spyOn(logger, "warn").mockImplementation(() => undefined),
});
