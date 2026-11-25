import type { DataTransferObject } from "../communication";
import type { ProcessorDto } from "./ProcessorDto";

/**
 * Data Transfer Object for Instructors
 */
export interface InstructorDto extends DataTransferObject {
	/**
	 * Addresses of Processors to be added to this Instructor.
	 * The order is important, this will be the ex
	 */
	processorContainer: ProcessorDto[];
}
