import { Design } from "./Design";
import type { Theme } from "@endjinn/interface";
import { themeDarkDto } from "./themeDarkDto";

export class ThemeDark extends Design {
	public constructor(dto: Theme["dto"]) {
		super(dto);
	}

	public override get fallBackDto(): Theme["fallBackDto"] {
		return themeDarkDto;
	}
}
