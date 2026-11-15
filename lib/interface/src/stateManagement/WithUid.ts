export interface WithUid {
	/**
	 * Container level Uid.
	 * Buckets and Modules are organized into a flat structure for easier access - hence `uid` instead of `pUid`.
	 */
	readonly uid: string;
}
