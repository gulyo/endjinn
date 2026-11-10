import { ColorBG, ColorText, Duration, Font, Layer, Length, type ThemeDto } from "@endjinn/interface";

/**
 * A modern, neutral dark theme: blue-grey surfaces, near-white text,
 * blue accent.
 */
export const themeDtoDark: ThemeDto = {
	css: {
		[ColorBG.PRIMARY]: "222, 14%, 11%",
		[ColorBG.SECONDARY]: "222, 13%, 16%",
		[ColorBG.HIGHLIGHT]: "222, 15%, 23%",
		[ColorBG.SUCCESS]: "145, 32%, 17%",
		[ColorBG.INFO]: "212, 36%, 18%",
		[ColorBG.WARNING]: "38, 40%, 18%",
		[ColorBG.ERROR]: "0, 40%, 18%",

		[ColorText.PRIMARY]: "222, 30%, 92%",
		[ColorText.SECONDARY]: "222, 12%, 70%",
		[ColorText.HIGHLIGHT]: "212, 85%, 68%",
		[ColorText.COMMENT]: "222, 10%, 52%",
		[ColorText.SUCCESS]: "145, 55%, 60%",
		[ColorText.INFO]: "212, 75%, 62%",
		[ColorText.WARNING]: "38, 80%, 60%",
		[ColorText.ERROR]: "0, 70%, 70%",

		[Duration.FANCY]: "1200ms",
		[Duration.LONG]: "600ms",
		[Duration.MEDIUM]: "300ms",
		[Duration.SHORT]: "150ms",

		[Layer.ELEVATED]: "128",
		[Layer.BACKDROP]: "256",
		[Layer.POPOVER]: "512",
		[Layer.TOAST]: "1024",

		[Font.DEFAULT]: "normal normal 400 100% 1rem/1.5 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.HEADER]: "normal normal 600 100% 1.25rem/1.4 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.TITLE]: "normal normal 700 100% 1.5rem/1.3 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.SUBTITLE]: "normal normal 500 100% 0.875rem/1.5 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",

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
	},
	numeric: {
		[Duration.FANCY]: 1200,
		[Duration.LONG]: 600,
		[Duration.MEDIUM]: 300,
		[Duration.SHORT]: 150,
	},
};
