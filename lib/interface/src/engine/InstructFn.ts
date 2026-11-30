import type { CommandDto } from "../control";

/**
 * An Instruct Function is a function that accepts and relays Commands
 */
export interface InstructFn {
	(command: CommandDto | CommandDto[]): void;
}
