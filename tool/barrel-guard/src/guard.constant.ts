export const SOURCE_EXTENSIONS = [".ts", ".tsx", ".mts"];

export const DECLARATION_SUFFIX = ".d.ts";

export const CONSTANT_FILE_SUFFIX = ".constant.ts";

export const BARREL_NAMES = ["index.ts", "index.tsx"];

export const DEFAULT_BARREL_NAME = "index.ts";

export const EXPLICIT_INDEX_SPECIFIER = /(?:^|\/)index(?:\.[mc]?[jt]sx?)?$/;

export const IGNORED_DIRECTORIES = [
	"node_modules",
	"dist",
	"build",
	"coverage",
	"generated",
	".git",
	".turbo",
	".idea",
	".claude",
	".agents",
];
