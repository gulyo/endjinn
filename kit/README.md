# kit — concrete EnDjinn implementations

A `kit` is a project that implements frequently used EnDjinn elements — like `Block`, `Module`, and in the future
`Renderer` — as **specific implementations** of the more generic "interfaces" / "base classes" / "default classes",
which live in [`../lib`](../lib): for example `ModuleTextInput` will be a descendant of `ModuleDefault`.

Unlike `lib/` (generic building blocks, contracts and base classes), kits ship **concrete, ready-to-use
implementations**. Kit projects always use **Vite** as the bundler and are always prepared to be pushed as npm
packages. Rules for working in kits: [`AGENTS.md`](./AGENTS.md).

## Members

| Project                                                            | Package                                   | Implements                                                                                                            |
| ------------------------------------------------------------------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [kit-block-essential](./kit-block-essential)                       | `@endjinn/kit-block-essential`            | the generic `Block`-es — base classes `createBlockBase`, `createEngineDefault` from `@endjinn/engine`                 |
| [kit-module-essential](./kit-module-essential)                     | `@endjinn/kit-module-essential`           | the generic `Module`-es — base classes `createModuleBase`, `createModuleDefault` from `@endjinn/dependency-injection` |
| [kit-renderable-essential-react](./kit-renderable-essential-react) | `@endjinn/kit-renderable-essential-react` | the generic React `Renderable` implementations — a React kit: `react` / `react-dom` are peer dependencies             |
