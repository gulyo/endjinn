import { Design, themeDtoConsole, themeDtoDark, themeDtoHappy, themeDtoLight } from "@endjinn/design";
import type { ThemeDto } from "@endjinn/interface";

/**
 * The themes selectable at run time, keyed by the `data-theme` attribute of
 * the switcher buttons.
 */
const THEMES = new Map<string, ThemeDto>([
	["console", themeDtoConsole],
	["dark", themeDtoDark],
	["happy", themeDtoHappy],
	["light", themeDtoLight],
]);

/** The theme that is pre-applied to the presentation when the page loads. */
const INITIAL_THEME = "console";

/**
 * Apply the theme selected by `button` to the presentation element and update
 * the pressed state of the whole switcher.
 */
function applyTheme(button: HTMLButtonElement): void {
	const dto = THEMES.get(button.dataset["theme"] ?? "");
	if (!dto) {
		return;
	}
	document.querySelectorAll<HTMLButtonElement>("button[data-theme]").forEach((entry) => {
		entry.setAttribute("aria-pressed", entry === button ? "true" : "false");
	});
	new Design(dto).applyToDom(document.body);
}

export const changeThemeInit = () => {
	new Design(themeDtoConsole).applyToDom(document.body);

	document.querySelectorAll<HTMLButtonElement>("button[data-theme]").forEach((button) => {
		button.addEventListener("click", () => {
			applyTheme(button);
		});
	});

	const initialButton = document.querySelector<HTMLButtonElement>(`button[data-theme="${INITIAL_THEME}"]`);
	if (initialButton) {
		applyTheme(initialButton);
	}
};
