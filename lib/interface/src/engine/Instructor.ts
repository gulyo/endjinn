import type { Providable } from "../injection";
import type { InstructorDto } from "./InstructorDto";
import type { ProcessorDto } from "./ProcessorDto";

/**
 * Entry point for controlling the system
 */
export interface Instructor extends Providable {
	/**
	 * Adds a new Processor to the Instructor
	 * @param dto
	 */
	addProcessor(dto: ProcessorDto | ProcessorDto[]): void;

	readonly dto: InstructorDto;
}
