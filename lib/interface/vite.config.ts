import { defineLibraryConfig } from "@endjinn/vite-config";
import jsonSchema from "@endjinn/vite-plugin-json-schema";
import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

export default defineConfig(
	defineLibraryConfig({ packageJson, plugins: [jsonSchema({ include: "./src/**/*Dto.ts" })] }),
);
