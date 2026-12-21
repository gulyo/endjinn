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
 * A bright, playful "happy" theme: warm cream surfaces, sunny and candy
 * accents, warm brown ink text, slightly airier line-heights.
 */
export const themeHappyDto: ThemeDto = {
	css: {
		[ColorBackground.PRIMARY]: "40, 60%, 96%",
		[ColorBackground.SECONDARY]: "40, 85%, 98%",
		[ColorBackground.HIGHLIGHT]: "48, 90%, 88%",
		[ColorBackground.SUCCESS]: "140, 55%, 90%",
		[ColorBackground.INFO]: "192, 60%, 90%",
		[ColorBackground.WARNING]: "48, 85%, 88%",
		[ColorBackground.ERROR]: "352, 70%, 93%",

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

		[Font.DEFAULT]: "normal normal 400 1rem/1.6 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.HEADER]: "normal normal 600 1.25rem/1.45 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.TITLE]: "normal normal 700 1.5rem/1.35 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
		[Font.SUBTITLE]: "normal normal 500 0.875rem/1.55 system-ui, -apple-system, Segoe UI, Roboto, sans-serif",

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
