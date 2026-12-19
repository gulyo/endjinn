# @tutorial/step002

Tutorial step 002, a [`LogicLibrary`](../../../lib/interface/src/injection/LogicLibrary.ts). It is
standalone (it uses nothing from other steps) and has no UI of its own: it demonstrates **streamed Markdown**.

| Export      | Purpose                                                                                                                                                                                                                  |
|-------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `initLogic` | Sets up a `layoutSingle` Layout (`main`), then creates a `ModuleMarkdown` (`["stream"]`) and a `markdown` Renderer for it in the Layout, and starts a `MarkdownStreamer` that sends `resource/stream.md` as chunks (`UPDATE_RENDERABLE` `{ chunk }`). |

How it works: each chunk lands in the Module's `chunks`; the Renderer commits them to the text one by one (the
"typing" effect) and fades the new words in; the last Command sets `complete: true`. See
[`kit-module-essential`](../../../kit/kitModuleEssential) and
[`kit-renderer-essential-react`](../../../kit/kitRendererEssentialReact).

`MarkdownStreamer` plays the role of the network: replace it with a real SSE / fetch reader that sends the same
Commands. Sources: [`src/resource`](./src/resource).

Library project: configs come from `@endjinn/eslint/library` and `@endjinn/typescript/library-react.json`, bundled
with Vite. Not published (`private: true`).
