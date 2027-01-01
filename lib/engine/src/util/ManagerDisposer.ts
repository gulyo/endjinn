import type { Manager } from "@endjinn/interface";

/**
 * Disposes Managers together with their items, in the given order. Items are snapshotted first, because their dispose handlers remove
 * them from the Manager.
 */
export class ManagerDisposer {
	public dispose(...managers: (Manager | undefined)[]): void {
		managers.forEach((manager) => {
			Array.from(manager ?? []).forEach(([, item]) => {
				item[Symbol.dispose]();
			});
			manager?.[Symbol.dispose]();
		});
	}
}
