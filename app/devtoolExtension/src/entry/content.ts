import { ContentRelay } from "../content";
import { RelayPortName } from "../enumerable";

const relay = new ContentRelay(() => chrome.runtime.connect({ name: RelayPortName.CONTENT }));
relay.start();

chrome.runtime.onMessage.addListener((message) => {
	relay.receive(message);
});
