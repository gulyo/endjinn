import { ProvidableBase } from "./ProvidableBase";
import type { Tag, Tagged } from "@endjinn/interface";

export class TaggedDefault extends ProvidableBase implements Tagged {
	declare public readonly dto: Tagged["dto"];

	protected tagContainer: Set<Tag> = new Set<Tag>();

	public constructor(dto: Tagged["dto"]) {
		super(dto);
		if (this.dto.tagContainer) {
			this.addTag(this.dto.tagContainer);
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
