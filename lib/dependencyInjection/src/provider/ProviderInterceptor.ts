import { ProviderBase } from "./ProviderBase";
import type { Interceptor, Provider } from "@endjinn/interface";

export class ProviderInterceptor extends ProviderBase<Interceptor> {
	public constructor(dto: Provider<Interceptor>["dto"]) {
		super(dto);
	}
}
