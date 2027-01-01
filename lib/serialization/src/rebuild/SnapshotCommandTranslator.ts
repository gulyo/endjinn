import {
	type CommandCreateRenderableDto,
	type CommandCreateRendererDto,
	type CommandCreateTriggerDto,
	type CommandDto,
	CommandType,
	type EngineSnapshotDto,
	type LayoutAreasDto,
	type LocationRendererOutput,
	type PathTree,
	type RenderableDto,
	type RendererDto,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { RENDERABLE_COMMAND_TYPE } from "./snapshotCommand.constant";

/**
 * A Renderer Dto as a snapshot lists it: a Layout carries its `areas`.
 */
type SnapshotRendererDto = RendererDto & { areas?: LayoutAreasDto };

/**
 * Translates an {@link EngineSnapshotDto} to the ordered Commands that rebuild it: every Renderable (the create
 * Command chosen by `providerName`), then every Renderer (with the `area` / `weight` it has in its parent Layout), then
 * every Trigger. The lists are parent-first, so their order is a valid creation order.
 */
export class SnapshotCommandTranslator {
	public translate(snapshot: EngineSnapshotDto): CommandDto[] {
		return [
			...snapshot.renderables.map((dto) => this.#renderable(dto)),
			...this.#renderers(snapshot.renderers),
			...snapshot.triggers.map((dto): CommandCreateTriggerDto => ({
				...commandHeader(),
				type: CommandType.CREATE_TRIGGER,
				dto,
			})),
		];
	}

	/**
	 * The `area` / `weight` of every Renderer placed in an Area of its parent Layout, by the key of its path.
	 */
	#locations(renderers: SnapshotRendererDto[]): Map<string, LocationRendererOutput> {
		const locations = new Map<string, LocationRendererOutput>();
		renderers.forEach(({ path, areas }) => {
			Object.entries(areas ?? {}).forEach(([area, entries]) => {
				entries?.forEach(({ alias, weight }) => {
					locations.set(this.#pathKey([...path, alias]), weight === undefined ? { area } : { area, weight });
				});
			});
		});
		return locations;
	}

	#pathKey(path: PathTree): string {
		return JSON.stringify(path);
	}

	#renderable(dto: RenderableDto): CommandDto {
		const type = RENDERABLE_COMMAND_TYPE[dto.providerName] ?? CommandType.CREATE_RENDERABLE;
		return { ...commandHeader(), type, dto } as CommandCreateRenderableDto;
	}

	/**
	 * The `areas` of a Layout are left out of its Dto: the Layout rebuilds them from the `area` / `weight` of its
	 * children's Commands.
	 */
	#renderers(renderers: SnapshotRendererDto[]): CommandCreateRendererDto[] {
		const locations = this.#locations(renderers);
		return renderers.map(({ areas: _areas, ...dto }) => ({
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto,
			...locations.get(this.#pathKey(dto.path)),
		}));
	}
}
