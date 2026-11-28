export abstract class ErrorBase extends Error {
	public override get message(): string {
		return this.constructor.name;
	}

	public override get name(): string {
		return this.constructor.name;
	}
}
