/**
 * How much of a node a snapshot keeps: `structure` leaves the payload out, `serialize` keeps it.
 */
export type SnapshotLevel = "serialize" | "structure";
