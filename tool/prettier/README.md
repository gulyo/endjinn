# @endjinn/prettier

Shared Prettier configuration for the EnDjinn Turborepo monorepo.
The config is a TypeScript file (`index.ts`, `main` points at it) —
Prettier ≥ 3.6 loads it natively.

`@endjinn/eslint` runs this exact config as the `prettier/prettier` lint
rule, and the root `.editorconfig` mirrors its rules, so all three stay in
sync: change the options here (and the `max_line_length` in `.editorconfig`)
when the style changes.

## Usage

In each project's `package.json`, add Prettier (from the workspace catalog)
pointed at the shared config:

```json
{
	"devDependencies": {
		"prettier": "catalog:"
	},
	"prettier": "@endjinn/prettier"
}
```

Or point the CLI at it explicitly:

```sh
prettier --config @endjinn/prettier .
```

## Options

| Option          | Value    | Notes                      |
|-----------------|----------|----------------------------|
| `printWidth`    | `120`    |                            |
| `singleQuote`   | `false`  | double quotes              |
| `useTabs`       | `true`   | tabs for indentation       |
| `tabWidth`      | `2`      |                            |
| `trailingComma` | `all`    |                            |
| `arrowParens`   | `always` |                            |
| `endOfLine`     | `lf`     | final newline always added |

Keep `max_line_length = 120` in the root `.editorconfig` in sync with
`printWidth` when changing the line width.
