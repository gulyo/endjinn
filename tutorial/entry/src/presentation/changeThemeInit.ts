import { type AllProviders, ProviderName } from "@endjinn/interface";

/** The theme that is pre-applied to the presentation when the page loads. */
const INITIAL_THEME = "dark";

/**
 * Apply the theme selected by `button` to the presentation element and update
 * the pressed state of the whole switcher.
 */
function applyTheme(button: HTMLButtonElement, providers: AllProviders): void {
	document.querySelectorAll<HTMLButtonElement>("button[data-theme]").forEach((entry) => {
		entry.setAttribute("aria-pressed", entry === button ? "true" : "false");
	});
	providers[ProviderName.THEME].provide({ dto: {}, key: button.dataset["theme"] }).applyToDom(document.body);
}

export const changeThemeInit = (providers: AllProviders) => {
	providers[ProviderName.THEME].provide({ dto: {}, key: INITIAL_THEME }).applyToDom(document.body);

	document.querySelectorAll<HTMLButtonElement>("button[data-theme]").forEach((button) => {
		button.addEventListener("click", () => {
			applyTheme(button, providers);
		});
	});

	const initialButton = document.querySelector<HTMLButtonElement>(`button[data-theme="${INITIAL_THEME}"]`);
	if (initialButton) {
		applyTheme(initialButton, providers);
	}
};
