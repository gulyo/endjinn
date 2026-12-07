# Relation of StateManagement and Blocks

## Original idea:

Originally the state was organized into `Module`s which were bundled into groups by `Bucket`s.
This was deliberately a two level structure.
Modules need to be flattened, because I like Redux.js, and in a Redux.js state multiple levels raise the
complexity inconveniently.

At a certain point it became clear, that `Bucket`s should be structured as a tree / forest instead of just one level.
(`Manager<Bucket>` was the container in the `Engine`.)

This change raised the question of convergence / divergence between the `Block`s and `Bucket`s.
Should EnDjinn enforce a correlation?
Will this confuse the users? (Developers working with EnDjinn in this case.)

## Layers and separation

1) I considered `data` layer (`Module`s) and `logic` layer (`Block`s) as two very separate things at first:

    - `data` layer is just about, storing, reading and checking the correctness (syntax, semantics) of the data. This
      layer should not make calculations or interact directly with other layers. (e.g.: this should not initiate
      fetching data, or creating other `Providable`s)
    - `logic` layer should watch `data`, make calculations, trigger actions, and so on. This layer should not store data
      itself. Provide derived data at the maximum.

2) Point 1) seems to be a clean approach, but it doesn't consider the consumers of raw (from `data`) and derived (from
   `logic`) data. A `Renderer` doesn't really care about the origin of the data. Let's say, we have a school class and
   want to display the average of the grades. The raw data is the grades of the students. The `Renderer` should not
   calculate the average -> we need a `Block` (`logic`). On the other hand, to display a `userName`, a simple `Module`
   would be enough. As a consequence, there should be an interface implemented both by `data` and `logic` layers to
   handle the consumption of the data.

## Access of the data

No matter how the `Module`s were stored, `Block`s and `Renderer`s should be able to access them directly.
This is important, for I want to avoid "property drilling" issues.

## Removal of `Bucket`s

It is clear, `Bucket`s should be removed. As soon as a tree must be built, `Bucket`s make no sense anymore.

## Run-time cleanup

I want to ensure unused `Providable`s get cleaned up properly.
The idea is to have observable lifecycle updates, or `onDispose` callbacks.
This way when a `Providable` gets disposed, all other `Providable`s depending on it will get disposed automatically.

## Ideas

1) `Block` and `Module` get a shared interface (get data, update, observable, etc.) that could be consumed by Renderers.
   They remain separated, `Block` satisfying `logic` layer, `Module` satisfying `data` layer. Yet, they are stored in
   the same tree (`TreeNode`), so the consumer sees no difference.
    - Keeps the clean approach (pro)
    - The user (developer who designs the command sending logic) needs to keep track of the types of the nodes in the
      tree. For example, if an "update Module" command hits a Block - the type cannot be deduced by the path in the
      tree, and the command can navigate only based on path -, it will cause a runtime error. (con)
    - Doesn't raise complexity much (pro)

2) `Block` is a proper `TreeNode` and `Module` implementation at the same time. A
   `Block` can store raw data, calculate data and trigger actions at the same time.
    - Raises complexity (con)
    - Breaks the clean approach (con)
    - One structure, easy to use, no command issue (pro)

3) Same as point 2), but with a soft restriction: a `Block` should not trigger actions, only store and calculate data.
   For watching changes of the data and triggering actions a separate interface will be created: `Trigger`
    - Maintains the most important part of the clean approach (pro)
    - Easy to use, command issue safe (pro)
    - Medium complexity (neutral)
    - Soft restriction / freedom - a developer may break the convention, and trigger actions from a `Module` or `Block`,
      it is their decision (pro)

## Decision

I will follow point `2)` in [Ideas](#ideas) with some additional details:

- I will keep both `Module` and `Block` and give default implementations. This saves extra complexity, while requires
  little effort to replace a `Module` with a `Block` in the logic of a future app. Consequence: both `Provider`s will be
  kept.
- The exact details of run-time cleanup are not fixed yet, but that's OK for now (out of the scope of this decision)
- The common interface will be named `Renderable` - extended by both `Module` and `Block`
- In the `Engine` the container will be: `renderables: Manager<Renderable>`. This means I will have a forest (multiple
  trees) of `Renderable`s
- I will create two default `Block` implementations (no extra interface, just different key in the `Provider`):
    - raw: Doesn't extend `Module`, has no state, only serves derived data. This is necessary, because (for example)
      unused Redux.js `Module`s would waste resources.
    - stateful: A `Module` will be the ancestor, so the `Block` can store its own state.
