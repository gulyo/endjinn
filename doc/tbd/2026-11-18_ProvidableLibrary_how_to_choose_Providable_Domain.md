# How to choose Provider domain in Providable Libraries?

## Issue:

When a Providable library gets loaded / initialized, it might use Providable-s from SystemArgs to get Providable
instances.

Example: A Module needs a Source instance, which was loaded from a different library.

How should the Module in this case choose the domain to obtain the Source instance from?

## Solution candidates

- default domain:
    - easy to implement
    - standardized solution
    - looses flexibility → Should I explicitly demand some Providable-s had default implementation registered?
- Using domain from `registerProvidableConstructors`
    - gives more flexibility
    - requires the user (developer) to build domain hierarchy
        - (!) Maybe I could help with supporting domain aliases
    - half solution - what guarantees all "mandatory" Providable-s use the same domain?
- Per Providable domain definition
    - HUGE impact on complexity
    - most dynamic, flexible solution

## Decision - 2026.11.19

An optional function can be passed to the ProvidableLibrary.

1: No function passed ⇒ default domain / key will be used

2: The function maps a given AddressProvidable

```typescript
// Proposed type
import { AddressProvider } from "@endjinn/interface";

type AdressProviderMapper = (address: AddressProvider) => AddressProvider
```

This combines convenience with flexibility.

- The function is optional
- AddressProvider has no mandatory member
- Makes it possible to create custom mapping for any downloaded library
