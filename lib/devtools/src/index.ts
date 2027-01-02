/**
 * @endjinn/devtools — page side of the EnDjinn DevTools: `CourierDevtools` bridges an Engine to the DevTools browser
 * extension over the page's `window`, and the bridge protocol types are shared with the extension.
 *
 * ```ts
 * import { KeyCourierDevtools, registerProvidableConstructors } from "@endjinn/devtools";
 * ```
 */

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export * from "./bridge";
export * from "./courier";
export * from "./enumerable";
export * from "./registerProvidableConstructors";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
