import { Design } from "./Design";
import type { Theme } from "@endjinn/interface";
import { themeLightDto } from "./themeLightDto";

export class ThemeLight extends Design {
	public constructor(dto: Theme["dto"]) {
		super(dto);
	}

	public override get fallBackDto(): Theme["fallBackDto"] {
		return themeLightDto;
	}
}
