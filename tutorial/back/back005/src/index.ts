import { logger } from "@endjinn/util";
import { BACK_DEFAULT_PORT, BACK_ENDPOINT } from "./back.constant";
import { createApp } from "./createApp";

const port = Number(process.env["PORT"] ?? BACK_DEFAULT_PORT);

createApp().listen(port, () => {
	logger.info(`back005 listening on http://localhost:${String(port)}${BACK_ENDPOINT}`);
});
