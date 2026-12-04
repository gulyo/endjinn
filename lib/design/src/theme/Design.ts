import { ProvidableBase } from "@endjinn/dependency-injection";
import { type CssVariable, type CssVariableNumeric, type Theme } from "@endjinn/interface";
import { themeDarkDto } from "./themeDarkDto";

export abstract class Design extends ProvidableBase implements Theme {
	public readonly css: { readonly [key in CssVariable]: string };
	declare public readonly dto: Theme["dto"];
	public readonly numeric: { readonly [key in CssVariableNumeric]: number };

	protected constructor(dto: Theme["dto"]) {
		super(dto);
		this.css = {
			...this.fallBackDto.css,
			...dto.css,
		};
		this.numeric = { ...this.fallBackDto.numeric, ...dto.numeric };
	}

	public applyToDom(elem: HTMLElement): void {
		Object.entries(this.css).forEach(([key, value]) => {
			elem.style.setProperty(key, value);
		});
	}

	public get fallBackDto(): Theme["fallBackDto"] {
		return themeDarkDto;
	}
}
