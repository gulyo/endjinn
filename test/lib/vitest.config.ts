import { defineConfig } from "vitest/config";
import { SOURCE_CONDITION } from "./vitest.constant.ts";

export default defineConfig({
	resolve: { conditions: [SOURCE_CONDITION] },
	ssr: { resolve: { conditions: [SOURCE_CONDITION] } },
	test: {
		include: ["src/**/*.test.ts"],
		restoreMocks: true,
		unstubGlobals: true,
	},
});
