/**
 * Special constructor for Extenders.
 * the `...args: any[]` is unfortunately necessary for mixins.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ExtenderConstructor<T = object> = new (...args: any[]) => T;
