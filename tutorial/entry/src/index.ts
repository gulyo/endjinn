import "./style";

import { changeThemeInit } from "./presentation";
import { getAllProviders } from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsRedux } from "@endjinn/state-redux";
import { registerProvidableConstructors as registerProvidableConstructorsDesign } from "@endjinn/design";

const providers = getAllProviders();

registerProvidableConstructorsDesign({ providers });

registerProvidableConstructorsRedux({ providers, libraryArgs: { name: "engine" } });

changeThemeInit(providers);
