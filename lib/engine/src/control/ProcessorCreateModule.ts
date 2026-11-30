import { ProcessorBase } from "./ProcessorBase";
import { type CommandDto, CommandType, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { MissingBucketIdentifierError } from "../error";

export class ProcessorCreateModule extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.CREATE_MODULE) {
			return false;
		}

		const { dto, bucketUid, bucketPUid, uid } = command;

		const bucket =
			(bucketUid && this.sysArgs.engine?.buckets.getSafe(bucketUid)) ||
			(bucketPUid && this.sysArgs.containerProvider[ProviderName.BUCKET].manager.getSafe(bucketPUid));

		if (!bucket) {
			throw new MissingBucketIdentifierError();
		}

		const address = this.translateAddressProvider({
			address: { domain: DEFAULT_DOMAIN, key: DEFAULT_KEY },
			provider: ProviderName.MODULE,
		});

		const provider = this.sysArgs.containerProvider[ProviderName.MODULE];

		const module = provider.provide({ ...address, dto });

		bucket.addModule({ uid, module });

		return true;
	}
}
