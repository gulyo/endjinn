import { ProvidableBase } from "@endjinn/dependency-injection";
import { type CssVariable, type CssVariableNumeric, type DTO_TYPE, type Theme } from "@endjinn/interface";

export class Design extends ProvidableBase implements Theme {
	public readonly css: { readonly [key in CssVariable]: string };
	declare public readonly [DTO_TYPE]: Theme[typeof DTO_TYPE];
	public readonly numeric: { readonly [key in CssVariableNumeric]: number };

	public constructor(dto: Theme[typeof DTO_TYPE]) {
		super(dto);
		this.css = dto.css;
		this.numeric = dto.numeric;
	}

	public applyToDom(elem: HTMLElement): void {
		Object.entries(this.css).forEach(([key, value]) => {
			elem.style.setProperty(key, value);
		});
	}
}
