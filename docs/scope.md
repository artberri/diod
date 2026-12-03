# Scope of the dependencies

The scope of a service decides when the container creates a new instance of it and when it reuses one. DIOD has three scopes:

| Scope | Method | One instance per |
| --- | --- | --- |
| Transient (default) | `.asTransient()` | injection: every `container.get()` and every dependency gets a new instance |
| Per request | `.asInstancePerRequest()` | `container.get()` call |
| Singleton | `.asSingleton()` | container |

```ts
const builder = new ContainerBuilder()
// ...
builder.registerAndUse(Whatever).asTransient() // Default
// or
builder.registerAndUse(Whatever).asInstancePerRequest()
// or
builder.registerAndUse(Whatever).asSingleton()
// ...
const container = builder.build()
```

The scope can be configured for factories and classes. Manually created instances (those registered with the `useInstance` method) are always singletons.

## Per request means one `container.get()` call

In `asInstancePerRequest()`, the request is a request to the container, **not an HTTP request**. One instance is shared by the service you ask for and by every dependency the container creates to build it. The next `container.get()` call starts again with new instances.

```ts
builder.registerAndUse(UnitOfWork).asInstancePerRequest()
builder.registerAndUse(CreateOrder) // depends on UnitOfWork and OrderRepository
builder.registerAndUse(OrderRepository) // depends on UnitOfWork

const container = builder.build()
container.get(CreateOrder) // CreateOrder and OrderRepository share one UnitOfWork
container.get(CreateOrder) // a new CreateOrder with a new UnitOfWork
```

## Scope in server applications

A container built when the server starts is shared by every HTTP request it handles, and so are its singletons. Don't store anything that belongs to one HTTP request (the current user, a database transaction, the platform bindings of serverless or edge runtimes) in a singleton of a shared container: the next request would see it.

To give each HTTP request its own instances, build a container per HTTP request, and register the request's values with `useInstance`. In that container, a singleton lives exactly as long as the HTTP request.

```ts
// container.ts
import { ContainerBuilder, type Container } from 'diod'
// Other imports...

export function createContainer(request: Request, env: Env): Container {
  const builder = new ContainerBuilder()
  builder.register(Database).useInstance(new D1Database(env.DB))
  builder.register(CurrentUser).useInstance(readUser(request))
  builder.register(Clock).use(SystemClock)
  builder.registerAndUse(SignOut).withDependencies([CurrentUser, Database, Clock])
  return builder.build({ autowire: false })
}
```

```ts
// handler.ts
export async function handle(request: Request, env: Env): Promise<Response> {
  const container = createContainer(request, env)
  await container.get(SignOut).execute()
  return new Response(null, { status: 204 })
}
```

Building a container is usually cheap next to handling the request: in a quick benchmark on Node.js, registering 50 services (each with up to three dependencies) and building the container took about 50 microseconds. The cost grows with the number of services and their dependencies, so measure it in your runtime if it matters. Keep the function that builds the container in one place, so every request gets the same registrations.
