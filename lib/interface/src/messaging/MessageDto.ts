import type {
	MessageDataDto,
	MessageSystemInitDto,
	MessageSystemRestoredDto,
	MessageSystemShutdownDto,
	MessageSystemStructureDto,
	MessageSystemWarningDto,
} from "./message";

export type MessageDto =
	| MessageSystemInitDto
	| MessageSystemRestoredDto
	| MessageSystemShutdownDto
	| MessageSystemStructureDto
	| MessageSystemWarningDto
	| MessageDataDto;
