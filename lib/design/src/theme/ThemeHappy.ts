import { Design } from "./Design";
import type { Theme } from "@endjinn/interface";
import { themeHappyDto } from "./themeHappyDto";

export class ThemeHappy extends Design {
	public constructor(dto: Theme["dto"]) {
		super(dto);
	}

	public override get fallBackDto(): Theme["fallBackDto"] {
		return themeHappyDto;
	}
}
