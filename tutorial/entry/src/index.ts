import "./style";

import { changeThemeInit } from "./presentation";
import { getAllProviders } from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsDesign } from "@endjinn/design";
import { registerProvidableConstructors as registerProvidableConstructorsSource } from "@endjinn/communication-rxjs";
import { registerProvidableConstructors as registerProvidableConstructorsRedux } from "@endjinn/state-redux";
import {
	getDefaultProcessorList,
	registerProvidableConstructors as registerProvidableConstructorsEngine,
} from "@endjinn/engine";
import { CommandType, ProviderName } from "@endjinn/interface";
import { generatePUid, logger } from "@endjinn/util";

const providers = getAllProviders();

registerProvidableConstructorsDesign({ providers });
registerProvidableConstructorsSource({ providers });
registerProvidableConstructorsRedux({ providers, libraryArgs: { name: "engine" } });
registerProvidableConstructorsEngine({ providers });

changeThemeInit(providers);

const engine = providers[ProviderName.ENGINE].provide({
	dto: {
		path: ["root"],
		instructorDto: { processorContainer: getDefaultProcessorList() },
	},
});

logger.debug(engine.pUid);

engine.instruct({
	pUid: generatePUid(),
	timestamp: Date.now(),
	type: CommandType.CREATE_BUCKET,
	dto: {
		moduleManager: {
			providerName: ProviderName.MODULE,
			itemContainer: [
				{
					uid: "main",
					dto: { content: { a: 2, title: "" }, tagged: {} },
				},
			],
		},
	},
	uid: "test",
});

const module = engine.buckets.getSafe("test").moduleManager.getSafe("main");
module.observable.subscribe((content) => (document.title = (content as { title: string }).title));
module.update({ title: "EnDjinn Tutorial" });
