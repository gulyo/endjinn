import { defineLibraryConfig } from "@endjinn/vite-config";
import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

export default defineConfig(defineLibraryConfig({ packageJson, stylelint: true }));
