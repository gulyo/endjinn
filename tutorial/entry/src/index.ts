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
import {
	type CommandCreateBucketDto,
	type CommandCreateModuleDto,
	CommandType,
	ProviderName,
} from "@endjinn/interface";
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
		instructorDto: { processorContainer: getDefaultProcessorList({ debug: true }) },
	},
});

logger.debug(engine.pUid);

engine.instruct([
	{
		pUid: generatePUid(),
		timestamp: Date.now(),
		type: CommandType.CREATE_BUCKET,
		dto: {
			moduleManager: {
				itemContainer: [],
			},
		},
		uid: "test",
	} satisfies CommandCreateBucketDto,
	{
		pUid: generatePUid(),
		timestamp: Date.now(),
		type: CommandType.CREATE_MODULE,
		bucketUid: "test",
		uid: "main",
		dto: { content: { a: 2, title: "" }, tagged: {} },
	} satisfies CommandCreateModuleDto,
]);

const module = engine.buckets.getSafe("test").modules.getSafe("main");
module.observable.subscribe((content) => (document.title = (content as { title: string }).title));
module.update({ title: "EnDjinn Tutorial" });
