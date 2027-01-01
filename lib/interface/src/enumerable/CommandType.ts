export enum CommandType {
	/**
	 * Assigns a child Renderer to an Area of its parent Layout
	 */
	ASSIGN_RENDERER_TO_AREA = "assignRendererToArea",
	/**
	 * Asks a specific Renderer to take a specific action
	 */
	ASK_RENDERER = "askRenderer",
	/**
	 * Creates a new Block in the Engine's Renderable forest
	 */
	CREATE_BLOCK = "createBlock",
	/**
	 * Creates a new Courier and adds it to the Engine under its alias
	 */
	CREATE_COURIER = "createCourier",
	/**
	 * Creates a new Interceptor and appends it to the outbound chain of a Courier (addressed by alias)
	 */
	CREATE_INTERCEPTOR = "createInterceptor",
	/**
	 * Creates a new Module in the Engine's Renderable forest
	 */
	CREATE_MODULE = "createModule",
	/**
	 * Creates a new Renderable in the Engine's Renderable forest (union command)
	 */
	CREATE_RENDERABLE = "createRenderable",
	/**
	 * Creates a new Renderer in the Engine's Renderer forest
	 */
	CREATE_RENDERER = "createRenderer",
	/**
	 * Creates a new Trigger in the Engine's Trigger forest
	 */
	CREATE_TRIGGER = "createTrigger",
	/**
	 * Deletes (disposes) a Courier of the Engine (addressed by alias)
	 */
	DELETE_COURIER = "deleteCourier",
	/**
	 * Deletes (disposes) the Interceptors of a Courier's outbound chain that match a Provider address
	 */
	DELETE_INTERCEPTOR = "deleteInterceptor",
	/**
	 * Deletes (disposes) a Renderable (Module or Block) in the Engine's Renderable forest
	 */
	DELETE_RENDERABLE = "deleteRenderable",
	/**
	 * Deletes (disposes) a Renderer in the Engine's Renderer forest
	 */
	DELETE_RENDERER = "deleteRenderer",
	/**
	 * Deletes the Modules bound by the `aliasMap` of a Renderer, which disposes the Renderer itself
	 */
	PURGE_RENDERER = "purgeRenderer",
	/**
	 * Deletes (disposes) a Trigger in the Engine's Trigger forest
	 */
	DELETE_TRIGGER = "deleteTrigger",
	/**
	 * Deletes the Modules bound by the `aliasMap` of a Trigger, which disposes the Trigger itself
	 */
	PURGE_TRIGGER = "purgeTrigger",
	/**
	 * Asks the Engine to transmit its structure in a `SYSTEM_STRUCTURE` Message
	 */
	REQUEST_STRUCTURE = "requestStructure",
	/**
	 * Updates the content of a Renderable in the Engine's Renderable forest
	 */
	UPDATE_RENDERABLE = "updateRenderable",
}
