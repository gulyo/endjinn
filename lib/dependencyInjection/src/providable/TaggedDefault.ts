import { ProvidableBase } from "./ProvidableBase";
import type { DTO_TYPE, Tag, Tagged } from "@endjinn/interface";

export class TaggedDefault extends ProvidableBase implements Tagged {
	declare protected readonly _dto: Tagged[typeof DTO_TYPE];
	declare public readonly [DTO_TYPE]: Tagged[typeof DTO_TYPE];

	protected tagContainer: Set<Tag> = new Set<Tag>();

	public constructor(dto: Tagged[typeof DTO_TYPE]) {
		super(dto);
		if (this._dto.tagContainer) {
			this.addTag(this._dto.tagContainer);
		}
	}

	public addTag(tag: Tag | Tag[]): void {
		if (Array.isArray(tag)) {
			tag.forEach((t) => this.tagContainer.add(t));
		} else {
			this.tagContainer.add(tag);
		}
	}

	public has(tag: Tag): boolean {
		return this.tagContainer.has(tag);
	}

	public remove(tag: Tag): void {
		this.tagContainer.delete(tag);
	}
}
