# endjinn

A complex ecosystem for building dynamic web pages

## kit/

A `kit` is a project that implements frequently used Endjinn elements —
like `Block`, `Module`, and in the future `Renderer` — as the specific
implementations of the more generic "interfaces" / "base classes" / "default
classes": for example `ModuleTextInput` will be a descendant of
`ModuleDefault`.

Kit projects always use **Vite** as the bundler and are always prepared to
be pushed as npm packages.

| Project | Description |
|:---|:---|
| [kit/kit-block-essential](./kit/kit-block-essential) | Essential `Block` implementations (concrete descendants of the generic `Block` base classes). |
| [kit/kit-module-essential](./kit/kit-module-essential) | Essential `Module` implementations (concrete descendants of the generic `Module` base classes). |