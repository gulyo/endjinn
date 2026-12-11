import type { ReactElement } from "react";
import { LayersBoard, MotionBoard, PaletteBoard, RadiiBoard, SpacingBoard, TypographyBoard } from "./board";
import { ThemeSelector } from "./ThemeSelector";

/** The design-system presentation together with its theme selector. */
export function DesignSystemShowcase(): ReactElement {
	return (
		<div className="showcase">
			<header className="showcase__header">
				<h1 className="showcase__brand">
					EnDjinn<span>Design System</span>
				</h1>
				<ThemeSelector />
			</header>

			<main className="presentation themed" id="presentation">
				<TypographyBoard />
				<PaletteBoard />
				<SpacingBoard />
				<RadiiBoard />
				<MotionBoard />
				<LayersBoard />
			</main>

			<footer className="showcase__footer">
				<p>Click a theme above — the whole presentation re-skins itself, in that theme&apos;s own time.</p>
			</footer>
		</div>
	);
}
