---
name: providable-implementation
description: Use when writing or registering a concrete implementation of a Providable interface (Block, Module, Renderer, ...) - the createX(baseClass) factory pattern, the withSource mixin, public-members-only rule, and the registerProvidableConstructors registration code.
---

# providable-implementation

Implementations of `Providable` descendants (`Block`, `Module`, `Renderer`, ...) are **not standalone classes**. A
`createX` factory receives a registered implementation of a parent interface as `baseClass` and returns a constructor
implementing at least one additional interface. Canonical example:
`lib/dependencyInjection/src/state/createModuleDefault.ts` (also `lib/engine/src/block/createBlockBase.ts`,
`createEngineDefault.ts`). Where it remembers data: `state-in-modules` skill.

## The factory

```ts
export const createX = (baseClass: ProvidableConstructor<Parent>): ProvidableConstructor<Child> =>
	class X extends baseClass implements Child {
		declare public readonly dto: Child["dto"];
		// ...
	};
```

Rules:

- Use **only public members** of `baseClass` (`dto`, `sysArgs`, `translateAddressProvider`, `instruct`, `pUid`, ...),
  never protected ones.
- The return type is `ProvidableConstructor<Child>` - it keeps the anonymous class's protected members out of the
  declaration emit.
- One exported factory per file (`createX.ts`), named after the thing.

## `withSource` mixin

Interfaces extending `Source` (`Renderable`, hence `Module` and `Block`) get `next` / `observable` from
`withSource` (`lib/dependencyInjection/src/communication/withSource.ts`) instead of re-implementing them:

```ts
export const createModuleBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Module> =>
	class ModuleBase extends withSource(baseClass) implements Module {
		// ...
	};
```

`withSource(baseClass)` returns `ProvidableConstructor<TBase & Source>` and delegates to a `ProviderName.SOURCE`
instance created from `sysArgs`. Users today: `createModuleBase`, `createBlockBase`, `createRendererBase`,
`createModuleRedux`. Same public-members-only rule applies.

## Registration

In the package's `registerProvidableConstructors` (follow `lib/engine/src/registerProvidableConstructors.ts`): resolve
the parent implementation as `baseClass`, then register `createX(baseClass)` under the child's `ProviderName` and key.

```ts
const override = addressProviderOverride ?? addressProviderIdentical;

const addressTreeNode = override({
	address: { domain: domain ?? DEFAULT_DOMAIN, key: DEFAULT_KEY },
	provider: ProviderName.TREE_NODE,
});
const baseClass = providers[ProviderName.TREE_NODE].resolve(addressTreeNode);

const addressBlock = override({
	address: { domain: domain ?? DEFAULT_DOMAIN, key: "myKitBlock" },
	provider: ProviderName.BLOCK,
});
providers[ProviderName.BLOCK].register({
	...addressBlock,
	constructorFn: createMyKitBlock(baseClass),
});
```

- `DEFAULT_DOMAIN`, `DEFAULT_KEY`, `addressProviderIdentical` come from `@endjinn/util`.
- `domain` / `addressProviderOverride` come from the `args` of `registerProvidableConstructors`; they let loaders and
  downloaded kits re-address registrations.
- Registration order matters when a class extends a registered one: `kit-module-essential`'s `markdown` extends the
  `Module` registered under the default key, so it must run after the state library's (see
  `tutorial/step/step001/src/initEngine.ts`).
- Keys: kit enums (`KeyModuleEssential`, `KeyRendererEssential`). Catalogue updates: `kit-docs-sync` skill.
- Renderers: `createRendererX(createRendererReactBase(baseRenderer))` - see `create-react-renderer`.
