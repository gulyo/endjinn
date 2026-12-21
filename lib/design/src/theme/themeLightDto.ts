import {
	ColorBackground,
	ColorText,
	Duration,
	Font,
	Layer,
	Length,
	Ratio,
	Shadow,
	type ThemeDto,
} from "@endjinn/interface";

/**
 * A clean light theme: soft grey and white surfaces, near-black text,
 * blue accent.
 */
export const themeLightDto: ThemeDto = {
	css: {
		[ColorBackground.PRIMARY]: "222, 22%, 96%",
		[ColorBackground.SECONDARY]: "0, 0%, 100%",
		[ColorBackground.HIGHLIGHT]: "222, 30%, 91%",
		[ColorBackground.SUCCESS]: "145, 48%, 92%",
		[ColorBackground.INFO]: "212, 45%, 92%",
		[ColorBackground.WARNING]: "40, 70%, 90%",
		[ColorBackground.ERROR]: "0, 70%, 93%",

		[ColorText.PRIMARY]: "222, 35%, 14%",
		[ColorText.SECONDARY]: "222, 14%, 40%",
		[ColorText.HIGHLIGHT]: "212, 72%, 42%",
		[ColorText.COMMENT]: "222, 10%, 55%",
		[ColorText.SUCCESS]: "145, 58%, 30%",
		[ColorText.INFO]: "212, 65%, 38%",
		[ColorText.WARNING]: "34, 72%, 32%",
		[ColorText.ERROR]: "0, 62%, 44%",

		[Duration.FANCY]: "1200ms",
		[Duration.LONG]: "600ms",
		[Duration.MEDIUM]: "300ms",
		[Duration.SHORT]: "150ms",

		[Layer.ELEVATED]: "128",
		[Layer.BACKDROP]: "256",
		[Layer.POPOVER]: "512",
		[Layer.TOAST]: "1024",

		[Font.DEFAULT]: "normal normal 400 1rem/1.5 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.HEADER]: "normal normal 600 1.25rem/1.4 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.TITLE]: "normal normal 700 1.5rem/1.3 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.SUBTITLE]: "normal normal 500 0.875rem/1.5 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",

		[Length.X1]: "0.0625rem",
		[Length.X2]: "0.125rem",
		[Length.X4]: "0.25rem",
		[Length.X8]: "0.5rem",
		[Length.X16]: "1rem",
		[Length.X32]: "2rem",
		[Length.X64]: "4rem",
		[Length.X128]: "8rem",
		[Length.X256]: "16rem",
		[Length.X384]: "24rem",
		[Length.X512]: "32rem",
		[Length.X768]: "48rem",
		[Length.BORDER_RADIUS]: "var(--edj-length-x8)",

		[Ratio.GOLDEN]: "1.618",

		[Shadow.SUBTLE]: "0 0.0625rem 0.25rem hsla(var(--edj-color-text-primary), 0.12)",
		[Shadow.PROMINENT]:
			"0 0.25rem 0.5rem hsla(var(--edj-color-text-primary), 0.14), 0 0.5rem 1.25rem hsla(var(--edj-color-text-primary), 0.1)",
	},
	numeric: {
		[Duration.FANCY]: 1200,
		[Duration.LONG]: 600,
		[Duration.MEDIUM]: 300,
		[Duration.SHORT]: 150,
	},
};
