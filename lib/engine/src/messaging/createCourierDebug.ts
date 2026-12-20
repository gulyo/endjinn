import type { Courier, MessageDto, ProvidableConstructor, Transmitter } from "@endjinn/interface";
import { logger } from "@endjinn/util";
import { createCourierBase } from "./createCourierBase";

/**
 * Creates a Courier constructor that logs every transmitted Message with the project logger (`logger.debug`).
 *
 * Messages are not forwarded anywhere else.
 */
export const createCourierDebug = (baseClass: ProvidableConstructor): ProvidableConstructor<Courier> =>
	class CourierDebug extends createCourierBase(baseClass) implements Courier {
		public override readonly transmit: Transmitter = async (message: MessageDto) => {
			logger.debug(message);
			await Promise.resolve();
		};
	};
