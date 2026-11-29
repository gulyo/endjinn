import { ProcessorBase } from "./ProcessorBase";
import { type Bucket, type CommandDto, CommandType, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { resolveProvider } from "@endjinn/dependency-injection";

export class ProcessorCreateBucket extends ProcessorBase {
	public process({ type, dto, uid }: CommandDto): boolean {
		if (type !== CommandType.CREATE_BUCKET) {
			return false;
		}

		const address = this.translateAddressProvider({
			address: { domain: DEFAULT_DOMAIN, key: DEFAULT_KEY },
			provider: ProviderName.BUCKET,
		});

		const provider = resolveProvider<Bucket>({
			containerProvider: this.sysArgs.containerProvider,
			providerName: ProviderName.BUCKET,
		});

		const bucket = provider.provide({ ...address, dto });

		this.sysArgs.engine?.addBucket({ uid, bucket });

		return true;
	}
}
