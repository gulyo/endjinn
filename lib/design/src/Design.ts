import { extenderProvidable } from "@endjinn/dependency-injection";
import {
	type CssVariable,
	type CssVariableNumeric,
	type DTO_TYPE,
	type Theme,
	type ThemeDto,
} from "@endjinn/interface";

export class Design extends extenderProvidable(Object) implements Theme {
	readonly css: { readonly [key in CssVariable]: string };
	declare [DTO_TYPE]: ThemeDto;
	readonly numeric: { readonly [key in CssVariableNumeric]: number };

	public constructor(dto: ThemeDto) {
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
