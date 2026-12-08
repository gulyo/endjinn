import "./style";
import { appInit } from "./logic";
import { type CommandCreateModuleDto, CommandType, ProviderName } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";

const engine = appInit();

engine.instruct([
	{
		...commandHeader(),
		type: CommandType.CREATE_MODULE,
		dto: {
			path: ["main"],
			content: { a: 1 },
			providerName: ProviderName.MODULE,
		},
	} satisfies CommandCreateModuleDto,
]);
