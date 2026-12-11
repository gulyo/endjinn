/**
 * The options of the `@typescript-eslint/naming-convention` rule shared by the presets: members and
 * functions are camelCase, types are PascalCase, constants may be UPPER_CASE. `react.ts` derives its own
 * variant from this list (React components are PascalCase functions).
 */
export const NAMING_CONVENTION_OPTIONS: Record<string, unknown>[] = [{
	selector: "memberLike",
	modifiers: ["public"],
	format: ["camelCase"],
	leadingUnderscore: "allow",
},
	{
		selector: "memberLike",
		modifiers: ["protected"],
		format: ["camelCase"],
		leadingUnderscore: "allow",
	},
	{
		selector: "memberLike",
		modifiers: ["private"],
		format: ["camelCase"],
		leadingUnderscore: "allow",
	},
	{
		selector: "memberLike",
		modifiers: ["#private"],
		format: ["camelCase"],
		leadingUnderscore: "allow",
	},

	{
		selector: "memberLike",
		modifiers: ["static"],
		format: ["UPPER_CASE"],
		leadingUnderscore: "allow",
	},

	{
		selector: "typeLike",
		format: ["PascalCase"],
	},

	{
		// PascalCase keeps type-paired constructs (e.g. `UserDtoSchema` for `UserDto`) aligned.
		selector: ["function", "parameter"],
		filter: {
			regex: "Schema$",
			match: true,
		},
		format: ["camelCase", "PascalCase"],
		leadingUnderscore: "allow",
	},

	{
		selector: ["function", "parameter"],
		format: ["camelCase"],
		leadingUnderscore: "allow",
	},

	{
		selector: ["variable"],
		filter: {
			regex: "Schema$",
			match: true,
		},
		format: ["PascalCase"],
		leadingUnderscore: "allow",
	},

	{
		selector: ["variable"],
		format: ["camelCase", "UPPER_CASE", "PascalCase"],
		leadingUnderscore: "allow",
	},
];
