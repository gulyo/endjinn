/** The themes offered by the selector: the theme provider key and its button label. */
export const THEMES = [
	{ key: "console", label: "Console" },
	{ key: "dark", label: "Dark" },
	{ key: "light", label: "Light" },
	{ key: "happy", label: "Happy" },
] as const;

/** The theme that is pre-applied to the presentation when the page loads. */
export const INITIAL_THEME = "dark";
