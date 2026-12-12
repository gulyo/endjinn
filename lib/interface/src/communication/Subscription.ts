import type { Observable } from "./Observable";

/**
 * Unsubscribe function that ends the subscription
 */
export type Subscription = ReturnType<Observable["subscribe"]>;
