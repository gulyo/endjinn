import { ProviderName } from "@endjinn/interface";
import { type ReactElement, useEffect, useState } from "react";
import { entryEngine } from "../../logic";
import { INITIAL_THEME, THEMES } from "./theme.constant";

/**
 * The theme switcher: applies the selected theme to the document body through the theme provider of the Engine's Providers (`entryEngine`).
 * It applies the initial theme on mount, so it has to stay mounted for as long as the theme should be active.
 */
export function ThemeSelector(): ReactElement {
	const [active, setActive] = useState<string>(INITIAL_THEME);

	useEffect(() => {
		entryEngine.sysArgs.providers[ProviderName.THEME].provide({ dto: {}, key: active }).applyToDom(document.body);
	}, [active]);

	return (
		<nav aria-label="Apply theme" className="switcher">
			{THEMES.map((theme) => (
				<button
					aria-pressed={theme.key === active}
					className="switcher__button"
					key={theme.key}
					onClick={() => {
						setActive(theme.key);
					}}
					type="button"
				>
					{theme.label}
				</button>
			))}
		</nav>
	);
}
