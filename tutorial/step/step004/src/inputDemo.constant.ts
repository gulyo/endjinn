import type { InputDemoEntry } from "./InputDemoEntry";

/**
 * The inputs of the demo - text, email and number. Everything but `primitive` is optional; the
 * `input` Renderer fills the gaps.
 */
export const INPUT_DEMO_ENTRIES: readonly InputDemoEntry[] = [
	{ name: "name", content: { label: "Name", primitive: "", placeholder: "Your name", required: true, maxLength: 40 } },
	{ name: "email", content: { label: "Email", primitive: "", type: "email", autoComplete: "email" } },
	{ name: "age", content: { label: "Age", primitive: 30, type: "number", min: 0, max: 120, step: 1 } },
];
