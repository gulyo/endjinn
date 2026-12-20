import type { InputDemoEntry } from "./InputDemoEntry";

/**
 * The inputs of the demo - one per interesting HTML 5 input type. Everything but `primitive` is optional; the
 * `input` Renderer fills the gaps.
 */
export const INPUT_DEMO_ENTRIES: readonly InputDemoEntry[] = [
	{ name: "bare", content: { primitive: "No label, no type - defaults only" } },
	{ name: "name", content: { label: "Name", primitive: "", placeholder: "Your name", required: true, maxLength: 40 } },
	{ name: "email", content: { label: "Email", primitive: "", type: "email", autoComplete: "email" } },
	{ name: "age", content: { label: "Age", primitive: 30, type: "number", min: 0, max: 120, step: 1 } },
	{ name: "volume", content: { label: "Volume", primitive: 40, type: "range", min: 0, max: 100, step: 5 } },
	{ name: "birthday", content: { label: "Birthday", primitive: "2000-01-01", type: "date" } },
	{ name: "colour", content: { label: "Colour", primitive: "#3366ff", type: "color" } },
	{ name: "subscribe", content: { label: "Subscribe to the newsletter", primitive: false, type: "checkbox" } },
	{ name: "locked", content: { label: "Read only", primitive: "Cannot be edited", readOnly: true } },
];
