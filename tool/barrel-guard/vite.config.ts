import { defineConfig } from "vitest/config";

export default defineConfig({
	build: {
		ssr: "src/main.ts",
		target: "node24",
		outDir: "dist",
	},
	test: {
		include: ["test/**/*.test.ts"],
	},
});
