import cors from "cors";
import express, { type Express } from "express";
import { BACK_BODY_LIMIT, BACK_ENDPOINT } from "./back.constant";
import { MessageController } from "./MessageController";

/**
 * Creates the Express app of back005: allows CORS, parses JSON bodies and routes `POST BACK_ENDPOINT` to the `MessageController`.
 */
export const createApp = (): Express => {
	const app = express();
	const controller = new MessageController();

	app.use(cors());
	app.use(express.json({ limit: BACK_BODY_LIMIT }));
	app.post(BACK_ENDPOINT, controller.handle);

	return app;
};
