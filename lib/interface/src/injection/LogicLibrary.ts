import type { Engine } from "../engine";

/**
 * A library that carries a piece of application logic instead of Providable constructors.
 *
 * Where a {@link ProvidableLibrary} contributes *what can be built* (it registers constructors into the providers), a
 * LogicLibrary contributes *what the app does*: it takes an {@link Engine}, applies its incorporated logic on it
 * (e.g. adds Renderables and Renderers, wires up communication) and hands the Engine back. Because every
 * LogicLibrary both receives and returns an Engine, they are chainable: the result of one can be passed straight into
 * the next. Tutorial steps (`tutorial/step`) are the typical LogicLibrary implementations.
 *
 * (Provided the project uses the official loading mechanism. Build-time includes might bypass this.)
 */
export interface LogicLibrary {
	/**
	 * Entry point for the loader, or for applying the logic manually.
	 *
	 * Takes the Engine to apply the logic on - or creates a new one when none is passed - and returns it, so the
	 * result can be passed straight into the next `initLogic` call, making the init functions chainable. The returned
	 * Engine is the same instance as the input unless the library had to create it.
	 * @param engine
	 */
	initLogic: InitLogic;
}

interface InitLogic {
	(engine?: Engine): Engine;
}
