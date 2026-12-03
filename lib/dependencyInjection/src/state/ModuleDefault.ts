import { ModuleBase } from "./ModuleBase";
import { type Module } from "@endjinn/interface";

export class ModuleDefault<TContent extends object = object> extends ModuleBase<TContent> {
	protected _content: TContent;

	public constructor(dto: Module<TContent>["dto"]) {
		super(dto);
		this._content = dto.content;
	}

	public override get content(): TContent {
		return this._content;
	}

	public override update(content: Partial<TContent>): void {
		this._content = {
			...this._content,
			...content,
		};
		this.source?.next(this._content);
	}
}
