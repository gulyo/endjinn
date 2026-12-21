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
 * A black-green "console" theme inspired by classic terminals:
 * dark green-tinted black surfaces, phosphor-green text, monospace fonts.
 */
export const themeConsoleDto: ThemeDto = {
	css: {
		[ColorBackground.PRIMARY]: "152, 28%, 5%",
		[ColorBackground.SECONDARY]: "152, 24%, 9%",
		[ColorBackground.HIGHLIGHT]: "148, 45%, 15%",
		[ColorBackground.SUCCESS]: "145, 38%, 16%",
		[ColorBackground.INFO]: "184, 42%, 14%",
		[ColorBackground.WARNING]: "45, 52%, 17%",
		[ColorBackground.ERROR]: "0, 50%, 16%",

		[ColorText.PRIMARY]: "132, 65%, 74%",
		[ColorText.SECONDARY]: "132, 28%, 56%",
		[ColorText.HIGHLIGHT]: "128, 85%, 58%",
		[ColorText.COMMENT]: "132, 10%, 45%",
		[ColorText.SUCCESS]: "145, 75%, 58%",
		[ColorText.INFO]: "184, 70%, 58%",
		[ColorText.WARNING]: "45, 85%, 60%",
		[ColorText.ERROR]: "0, 75%, 68%",

		[Duration.FANCY]: "1200ms",
		[Duration.LONG]: "600ms",
		[Duration.MEDIUM]: "300ms",
		[Duration.SHORT]: "150ms",

		[Layer.ELEVATED]: "128",
		[Layer.BACKDROP]: "256",
		[Layer.POPOVER]: "512",
		[Layer.TOAST]: "1024",

		[Font.DEFAULT]: "normal normal 400 1rem/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
		[Font.HEADER]: "normal normal 600 1.25rem/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
		[Font.TITLE]: "normal normal 700 1.5rem/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
		[Font.SUBTITLE]: "normal normal 500 0.875rem/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",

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
