import { ColorBG, ColorText, Duration, Font, Layer, Length, type ThemeDto } from "@endjinn/interface";

/**
 * A black-green "console" theme inspired by classic terminals:
 * dark green-tinted black surfaces, phosphor-green text, monospace fonts.
 */
export const themeDtoConsole: ThemeDto = {
	css: {
		[ColorBG.PRIMARY]: "152, 28%, 5%",
		[ColorBG.SECONDARY]: "152, 24%, 9%",
		[ColorBG.HIGHLIGHT]: "148, 45%, 15%",
		[ColorBG.SUCCESS]: "145, 38%, 16%",
		[ColorBG.INFO]: "184, 42%, 14%",
		[ColorBG.WARNING]: "45, 52%, 17%",
		[ColorBG.ERROR]: "0, 50%, 16%",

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

		[Font.DEFAULT]: "normal normal 400 100% 1rem/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
		[Font.HEADER]: "normal normal 600 100% 1.25rem/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
		[Font.TITLE]: "normal normal 700 100% 1.5rem/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
		[Font.SUBTITLE]: "normal normal 500 100% 0.875rem/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",

		[Length.X1]: "0.25rem",
		[Length.X2]: "0.5rem",
		[Length.X4]: "1rem",
		[Length.X8]: "2rem",
		[Length.X16]: "4rem",
		[Length.X32]: "8rem",
		[Length.X64]: "16rem",
		[Length.X128]: "32rem",
		[Length.X256]: "64rem",
		[Length.X384]: "96rem",
		[Length.X512]: "128rem",
		[Length.X768]: "192rem",
	},
	numeric: {
		[Duration.FANCY]: 1200,
		[Duration.LONG]: 600,
		[Duration.MEDIUM]: 300,
		[Duration.SHORT]: 150,
	},
};
