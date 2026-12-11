/** The id of the virtual module that re-exports a CommonJS peer with named exports. */
export const PEER_ENTRY_ID = "virtual:peer-entry";

/** The resolved (`\0`-prefixed) form of {@link PEER_ENTRY_ID}, as Rolldown expects for virtual modules. */
export const RESOLVED_PEER_ENTRY_ID = `\0${PEER_ENTRY_ID}`;
