import { ColorBG, ColorText, Duration, Font, Layer, Length, type ThemeDto } from "@endjinn/interface";

/**
 * A bright, playful "happy" theme: warm cream surfaces, sunny and candy
 * accents, warm brown ink text, slightly airier line-heights.
 */
export const themeDtoHappy: ThemeDto = {
	css: {
		[ColorBG.PRIMARY]: "40, 60%, 96%",
		[ColorBG.SECONDARY]: "40, 85%, 98%",
		[ColorBG.HIGHLIGHT]: "48, 90%, 88%",
		[ColorBG.SUCCESS]: "140, 55%, 90%",
		[ColorBG.INFO]: "192, 60%, 90%",
		[ColorBG.WARNING]: "48, 85%, 88%",
		[ColorBG.ERROR]: "352, 70%, 93%",

		[ColorText.PRIMARY]: "30, 45%, 18%",
		[ColorText.SECONDARY]: "30, 22%, 42%",
		[ColorText.HIGHLIGHT]: "25, 90%, 50%",
		[ColorText.COMMENT]: "30, 16%, 58%",
		[ColorText.SUCCESS]: "142, 62%, 30%",
		[ColorText.INFO]: "198, 72%, 36%",
		[ColorText.WARNING]: "35, 82%, 40%",
		[ColorText.ERROR]: "352, 68%, 50%",

		[Duration.FANCY]: "1200ms",
		[Duration.LONG]: "600ms",
		[Duration.MEDIUM]: "300ms",
		[Duration.SHORT]: "150ms",

		[Layer.ELEVATED]: "128",
		[Layer.BACKDROP]: "256",
		[Layer.POPOVER]: "512",
		[Layer.TOAST]: "1024",

		[Font.DEFAULT]: "normal normal 400 100% 1rem/1.6 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.HEADER]: "normal normal 600 100% 1.25rem/1.45 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.TITLE]: "normal normal 700 100% 1.5rem/1.35 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.SUBTITLE]: "normal normal 500 100% 0.875rem/1.55 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",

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
