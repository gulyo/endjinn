import { BackgroundRouter } from "../background";

const router = new BackgroundRouter((tabId, message) => {
	void chrome.tabs.sendMessage(tabId, message).catch(() => undefined);
});

chrome.runtime.onConnect.addListener((port) => {
	router.connect(port);
});
