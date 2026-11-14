import {
	type DataTransferObject,
	type DisposeHandler,
	type DTO_TYPE,
	type Extender,
	type ExtenderConstructor,
	type Providable,
	type ProvidableDto,
	type PUid,
	type Serializable,
	type SystemArgs,
} from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";
import { MissingSystemArgsError } from "../error";

export const extenderProvidable: Extender<Providable> = <TBase extends ExtenderConstructor>(base: TBase) => {
	return class extends base implements Providable, Serializable {
		protected _pUid: PUid;
		#sysArgs?: SystemArgs;
		protected readonly disposeHandlerList: DisposeHandler[] = [];

		declare [DTO_TYPE]: ProvidableDto;

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		public constructor(...args: any[]) {
			super(args);
			this._pUid = (args[0] as ProvidableDto).pUid ?? generatePUid();
		}

		public addDisposeHandler(handler: DisposeHandler): void {
			this.disposeHandlerList.push(handler);
		}

		public get pUid(): PUid {
			return this._pUid;
		}

		public serialize(): DataTransferObject {
			return {
				pUid: this.pUid,
			};
		}

		public [Symbol.dispose]() {
			this.disposeHandlerList.forEach((dh) => {
				dh();
			});
		}

		public get sysArgs(): SystemArgs {
			if (!this.#sysArgs) {
				throw new MissingSystemArgsError();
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
