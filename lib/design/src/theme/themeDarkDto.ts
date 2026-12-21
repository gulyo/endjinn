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
 * A modern, neutral dark theme: blue-grey surfaces, near-white text,
 * blue accent.
 */
export const themeDarkDto: ThemeDto = {
	css: {
		[ColorBackground.PRIMARY]: "222, 14%, 11%",
		[ColorBackground.SECONDARY]: "222, 13%, 16%",
		[ColorBackground.HIGHLIGHT]: "222, 15%, 23%",
		[ColorBackground.SUCCESS]: "145, 32%, 17%",
		[ColorBackground.INFO]: "212, 36%, 18%",
		[ColorBackground.WARNING]: "38, 40%, 18%",
		[ColorBackground.ERROR]: "0, 40%, 18%",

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
