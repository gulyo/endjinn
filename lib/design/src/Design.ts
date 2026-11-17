import { ProvidableBase } from "@endjinn/dependency-injection";
import { type CssVariable, type CssVariableNumeric, type DTO_TYPE, type Theme } from "@endjinn/interface";

export class Design extends ProvidableBase implements Theme {
	readonly css: { readonly [key in CssVariable]: string };
	declare readonly [DTO_TYPE]: Theme[typeof DTO_TYPE];
	readonly numeric: { readonly [key in CssVariableNumeric]: number };

	public constructor(dto: Theme[typeof DTO_TYPE]) {
		super(dto);
		this.css = dto.css;
		this.numeric = dto.numeric;
	}

	applyToDom(elem: HTMLElement): void {
		Object.entries(this.css).forEach(([key, value]) => {
			elem.style.setProperty(key, value);
		});
	}
}
