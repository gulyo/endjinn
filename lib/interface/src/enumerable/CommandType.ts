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
	 * Deletes (disposes) a Module in the Engine's Renderable forest
	 */
	DELETE_MODULE = "deleteModule",
	/**
	 * Deletes (disposes) a Renderer in the Engine's Renderer forest
	 */
	DELETE_RENDERER = "deleteRenderer",
	/**
	 * Deletes (disposes) a Trigger in the Engine's Trigger forest
	 */
	DELETE_TRIGGER = "deleteTrigger",
	/**
	 * Updates the content of a Renderable in the Engine's Renderable forest
	 */
	UPDATE_RENDERABLE = "updateRenderable",
}
