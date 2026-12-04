import { Design } from "./Design";
import { themeConsoleDto } from "./themeConsoleDto";
import type { Theme } from "@endjinn/interface";

export class ThemeConsole extends Design {
	public constructor(dto: Theme["dto"]) {
		super(dto);
	}

	public override get fallBackDto(): Theme["fallBackDto"] {
		return themeConsoleDto;
	}
}
