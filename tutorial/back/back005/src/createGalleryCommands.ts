import {
	AreaDisplayFormat,
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	type CommandDto,
	CommandType,
	ProviderName,
	type PathTree,
} from "@endjinn/interface";
import type { ModuleImagePayload, ModuleLayoutPayload } from "@endjinn/kit-module-essential";
import type {
	RendererImageAlias,
	RendererLayoutSingleAlias,
	RendererLayoutSingleArea,
} from "@endjinn/kit-renderer-essential-react";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import { GALLERY_AREA, RENDERER_KEY_IMAGE, RENDERER_KEY_LAYOUT_SINGLE, RESULTS_PATH } from "./reducer.constant";

/**
 * Commands that create a gallery in the `results` Outlet: a `layoutSingle` Layout (alias `name`, `GRID` display) with
 * one `image` Renderer per url. Every Renderer has a Module at the same path, so the Module tree mirrors the Renderer
 * tree: disposing the Module of the gallery removes the whole gallery.
 * @param name compact name of the gallery: the alias of the Layout Renderer in the Outlet
 * @param label what the image shows, the alternative text of the images
 * @param urls urls of the images
 */
export const createGalleryCommands = (name: string, label: string, urls: readonly string[]): CommandDto[] => {
	const galleryPath: PathTree = [...RESULTS_PATH, name];
	return [
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: galleryPath,
				content: { [GALLERY_AREA]: { displayFormat: AreaDisplayFormat.GRID } },
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModuleLayoutPayload<RendererLayoutSingleArea>>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: { path: galleryPath, key: RENDERER_KEY_LAYOUT_SINGLE, aliasMap: { layout: galleryPath } },
		} satisfies CommandCreateRendererDto<RendererLayoutSingleAlias, RendererLayoutSingleArea>,
		...urls.flatMap((url, index) => {
			const imagePath: PathTree = [...galleryPath, `image${String(index)}`];
			return [
				{
					...commandHeader(),
					type: CommandType.CREATE_MODULE,
					dto: {
						path: imagePath,
						content: { url, alt: label, loading: "lazy", referrerPolicy: "no-referrer" },
						providerName: ProviderName.MODULE,
					},
				} satisfies CommandCreateModuleDto<ModuleImagePayload>,
				{
					...commandHeader(),
					type: CommandType.CREATE_RENDERER,
					dto: {
						path: imagePath,
						key: RENDERER_KEY_IMAGE,
						aliasMap: { image: imagePath },
					},
					area: GALLERY_AREA,
					weight: DEFAULT_RENDERER_WEIGHT + index,
				} satisfies CommandCreateRendererDto<RendererImageAlias, RendererLayoutSingleArea>,
			];
		}),
	];
};
