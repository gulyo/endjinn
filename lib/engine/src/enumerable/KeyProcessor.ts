/**
 * Keys in a Provider Processors are registered by.
 */
export enum KeyProcessor {
	ASSIGN_RENDERER_TO_AREA = "assignRendererToArea",
	CREATE_COURIER = "createCourier",
	CREATE_INTERCEPTOR = "createInterceptor",
	CREATE_RENDERABLE = "createRenderable",
	CREATE_RENDERER = "createRenderer",
	CREATE_TRIGGER = "createTrigger",
	DELETE_COURIER = "deleteCourier",
	DELETE_INTERCEPTOR = "deleteInterceptor",
	DELETE_RENDERABLE = "deleteRenderable",
	DELETE_RENDERER = "deleteRenderer",
	PURGE_RENDERER = "purgeRenderer",
	DELETE_TRIGGER = "deleteTrigger",
	PURGE_TRIGGER = "purgeTrigger",
	REQUEST_STRUCTURE = "requestStructure",
	UPDATE_RENDERABLE = "updateRenderable",
	DEBUG = "debug",
}
