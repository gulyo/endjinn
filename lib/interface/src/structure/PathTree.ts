import type { Alias } from "./Alias";

/**
 * Path of a TreeNode instance in a hierarchy.
 *
 * Last element of the Path is the name of the instance, thus it is mandatory.
 */
export type PathTree = [Alias, ...Alias[]];
