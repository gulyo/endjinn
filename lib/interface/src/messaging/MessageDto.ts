import type { MessageDataDto, MessageSystemInitDto, MessageSystemShutdownDto } from "./message";

export type MessageDto = MessageSystemInitDto | MessageSystemShutdownDto | MessageDataDto;
