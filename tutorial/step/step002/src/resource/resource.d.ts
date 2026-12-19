/**
 * Typing of Markdown files imported as raw text: `import text from "./file.md?raw"` (a Vite feature).
 */
declare module "*.md?raw" {
	const content: string;
	export default content;
}
