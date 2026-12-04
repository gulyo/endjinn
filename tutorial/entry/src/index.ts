import "./style";

import { changeThemeInit } from "./presentation";
import {
	ProvidersNotSetError,
	registerProvidableConstructors as registerProvidableConstructorsDI,
} from "@endjinn/dependency-injection";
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

const init = async () => {
	const args = registerProvidableConstructorsDI({});
	if (!args.providers) {
		throw new ProvidersNotSetError();
	}
	const providers = args.providers;

	const manifest = await fetch("lib/design/index.js").catch((error: unknown) => logger.error(error as string));
	if (manifest) {
		logger.info(manifest);
	}
	registerProvidableConstructorsDesign(args);

	registerProvidableConstructorsSource(args);
	registerProvidableConstructorsRedux({ ...args, libraryArgs: { name: "engine" } });
	registerProvidableConstructorsEngine(args);

	changeThemeInit(providers);

	const engine = providers[ProviderName.ENGINE].provide({
		dto: {
			path: ["engine"],
			instructor: { processorContainer: getDefaultProcessorList({ debug: true }) },
			buckets: {
				itemContainer: [
					{
						uid: "engine",
						dto: {
							path: ["engine"],
							modules: {
								itemContainer: [
									{ uid: "first", dto: { content: { a: 10 } } },
									{
										uid: "second",
										dto: { content: { a: 20 } },
									},
								],
							},
						},
					},
					{
						uid: "backupEngine",
						dto: {
							path: ["backupEngine"],
							modules: {
								itemContainer: [
									{ uid: "third", dto: { content: { a: 30 } } },
									{
										uid: "fourth",
										dto: { content: { a: 40 } },
									},
								],
							},
						},
					},
				],
			},
		},
	});

	logger.debug(engine.pUid);

	engine.instruct([
		{
			pUid: generatePUid(),
			timestamp: Date.now(),
			type: CommandType.CREATE_BUCKET,
			dto: {
				path: ["test"],
				modules: {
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
};

init().catch((err: unknown) => logger.error(err as string));
