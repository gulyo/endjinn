/** The card densities of the spacing board: name, CSS modifier and the padding spec caption. */
export const SPACING_CARDS = [
	{ name: "Compact", modifier: "compact", specs: "padding: ×8 · ×16" },
	{ name: "Cozy", modifier: "cozy", specs: "padding: ×16 · ×32" },
	{ name: "Roomy", modifier: "roomy", specs: "padding: ×32 · ×64" },
] as const;

/** The steps of the length scale, in pixels at a 16px base. */
export const SPACING_STEPS = [1, 2, 4, 8, 16, 32] as const;
