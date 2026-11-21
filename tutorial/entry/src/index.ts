import "./style";

import { changeThemeInit } from "./presentation";
import { getAllProviders } from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsDesign } from "@endjinn/design";
import { registerProvidableConstructors as registerProvidableConstructorsSource } from "@endjinn/communication-rxjs";
import { registerProvidableConstructors as registerProvidableConstructorsRedux } from "@endjinn/state-redux";
import { ProviderName } from "@endjinn/interface";

const providers = getAllProviders();

registerProvidableConstructorsDesign({ providers });

registerProvidableConstructorsSource({ providers });
registerProvidableConstructorsRedux({ providers, libraryArgs: { name: "engine" } });

changeThemeInit(providers);

const module = providers[ProviderName.MODULE].provide({ dto: { content: { a: 2, title: "" }, tagged: {} } });
module.observable.subscribe((content) => (document.title = (content as { title: string }).title));
module.update({ title: "EnDjinn Tutorial" });
