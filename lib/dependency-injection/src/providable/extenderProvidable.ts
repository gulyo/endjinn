import {
	type DataTransferObject,
	type Disposable,
	DTO_TYPE,
	type Extender,
	type ExtenderConstructor,
	type Providable,
	type ProvidableDto,
	type PUid,
	type Serializable,
	type SystemArgs,
} from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";
import { SystemArgsIsUndefinedError } from "../error";

export const extenderProvidable: Extender<Providable> = <TBase extends ExtenderConstructor<Disposable>>(
	base: TBase,
) => {
	return class extends base implements Providable, Serializable {
		protected _pUid: PUid = generatePUid();
		#sysArgs?: SystemArgs;

		declare [DTO_TYPE]: ProvidableDto;

		public get pUid(): PUid {
			return this._pUid;
		}

		public serialize(): DataTransferObject {
			return {
				pUid: this.pUid,
			};
		}

		public override [Symbol.dispose]() {
			super[Symbol.dispose]?.();
		}

		public get sysArgs(): SystemArgs {
			if (!this.#sysArgs) {
				throw new SystemArgsIsUndefinedError();
			}
			return this.#sysArgs;
		}

		public set sysArgs(value: SystemArgs) {
			this.#sysArgs = value;
		}

		public override toString(): string {
			return JSON.stringify(this.serialize());
		}
	};
};
