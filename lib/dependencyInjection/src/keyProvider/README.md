# Key of a Provider

The EnDjinn ecosystem leans heavily on Providers, which are basically factories.

Providers use `string` type as keys, because the items to be registered are unknown, so
keys cannot be limited.

On the other hand, this freedom of keys open up the opportunity of typo-s and lazy developers to
break the concept.

These predefined keys are a partial solution for this issue.
Libraries of Providable implementations should provide these keys which will not be enforced in
compile time, but give extra security against typo-s.
