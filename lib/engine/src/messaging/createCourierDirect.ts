import type { Courier, ProvidableConstructor } from "@endjinn/interface";
import { createCourierBase } from "./createCourierBase";

/**
 * Creates a Courier constructor that transmits Messages nowhere: it only feeds them to its own Source (`next`), so
 * `observable` subscribers receive them directly.
 */
export const createCourierDirect = (baseClass: ProvidableConstructor): ProvidableConstructor<Courier> =>
	class CourierDirect extends createCourierBase(baseClass) implements Courier {};
