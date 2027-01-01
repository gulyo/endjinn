import type {
	MessageDataDto,
	MessageSystemInitDto,
	MessageSystemRestoredDto,
	MessageSystemShutdownDto,
	MessageSystemWarningDto,
} from "./message";

export type MessageDto =
	MessageSystemInitDto | MessageSystemRestoredDto | MessageSystemShutdownDto | MessageSystemWarningDto | MessageDataDto;
