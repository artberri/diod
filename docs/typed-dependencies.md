# Type-checked dependencies

In TypeScript, the list passed to `.withDependencies()` is checked against the constructor of the registered class, so these mistakes are compile errors:

- a wrong order, or an identifier that doesn't provide the type of its parameter;
- too few or too many dependencies (parameters with a default value can be left out).

```ts
class SignOut {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly clock: Clock,
    private readonly logger: Logger
  ) {}
}

builder.registerAndUse(SignOut).withDependencies([SessionRepository, Clock, Logger]) // OK
builder.registerAndUse(SignOut).withDependencies([SessionRepository, Logger, Clock])
// Error: Type 'typeof Logger' is not assignable to type 'Abstract<Clock>'.
//   Types of property 'prototype' are incompatible.
//     Property 'now' is missing in type 'Logger' but required in type 'Clock'.
```

The check works the same with `register(Clock).use(SystemClock).withDependencies([...])`, where it reads the constructor of `SystemClock`. A concrete class can be passed where its abstraction is expected (`SystemClock` for `Clock`), as long as it is registered.

To declare the list in a variable, add `as const`: a plain array has no fixed length, so it can't be checked against the parameters and is rejected. A list built at run time (with `map`, `slice` or from configuration) has no fixed length either: register such a class with `useFactory` instead.

```ts
const dependencies = [SessionRepository, Clock, Logger] as const
builder.registerAndUse(SignOut).withDependencies(dependencies)
```

Vanilla JavaScript doesn't get the check, unless the project type-checks its JavaScript files with `checkJs`.

## What the compiler can't catch

TypeScript compares classes by their shape, not by their name. So the check can't tell apart classes with the same members:

- two abstract classes with the same members, such as `Clock` and `Deadline` that both only have `now(): Date`, or an implementation of one passed for the other;
- two repositories that extend the same generic base with the same entity, or with entities where one has all the fields of the other;
- a parameter whose type is an abstract class with no members, or `object`: any identifier matches it.

The check is also off, or narrower, in two cases:

- **An explicit type argument:** `registerAndUse<SignOut>(SignOut)` accepts any list. Leave the type argument out and let TypeScript infer it.
- **Overloaded constructors:** only the last overload is checked. Register a class with overloaded constructors with `useFactory`.

Two cases compile but fail when the container is built, because the container counts the dependencies a class needs with its `length`, which counts every parameter before the first one with a default value:

- **Optional parameters without a default value:** with `constructor(clock: Clock, logger?: Logger)`, the compiler accepts `[Clock]`, but `build()` still expects two dependencies. Give the parameter a default value (`logger: Logger = new ConsoleLogger()`) or declare it.
- **A constructor without parameters in a class whose base class has some:** for `class Routes extends BaseRoute { constructor() { super('home') } }`, the compiler expects `[]`, but `build()` counts the parameters of `BaseRoute`. Register such a class with `useFactory`.

### Telling same-shaped abstractions apart

Give each abstraction a property with its own literal type. Declared with `declare`, it adds nothing to the compiled code.

```ts
export abstract class Clock {
  declare readonly kind: 'Clock'
  abstract now(): Date
}

export abstract class Deadline {
  declare readonly kind: 'Deadline'
  abstract now(): Date
}

export class SystemClock implements Clock {
  declare readonly kind: 'Clock'
  now(): Date {
    return new Date()
  }
}
```

Now `Deadline`, and any implementation of it, is rejected where a `Clock` is expected. The property must be required: if it is optional (`kind?`), an implementation that doesn't declare it still matches any of the abstractions. The cost is that every implementation, test fakes included, has to declare the property too.
