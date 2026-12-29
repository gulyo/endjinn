import type {
	MessageDataDto,
	MessageSystemInitDto,
	MessageSystemShutdownDto,
	MessageSystemWarningDto,
} from "./message";

export type MessageDto = MessageSystemInitDto | MessageSystemShutdownDto | MessageSystemWarningDto | MessageDataDto;
