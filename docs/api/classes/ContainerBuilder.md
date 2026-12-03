[**DIOD v4.1.0**](../README.md)

***

# Class: ContainerBuilder

Used to build an [Container](../interfaces/Container.md) from service registrations.

## Constructors

### Constructor

> **new ContainerBuilder**(): `ContainerBuilder`

#### Returns

`ContainerBuilder`

## Methods

### build()

> **build**(`options?`): [`Container`](../interfaces/Container.md)

Builds an immutable [Container](../interfaces/Container.md).

#### Parameters

##### options?

[`BuildOptions`](../type-aliases/BuildOptions.md) = `{}`

Build options.

#### Returns

[`Container`](../interfaces/Container.md)

***

### isRegistered()

> **isRegistered**\<`T`\>(`identifier`): `boolean`

Checks whether a service is registered or not.

#### Type Parameters

##### T

`T`

The type of the service.

#### Parameters

##### identifier

[`Identifier`](../type-aliases/Identifier.md)\<`T`\>

The class that identifies this service to be checked.

#### Returns

`boolean`

***

### register()

> **register**\<`T`\>(`identifier`): [`Registration`](../interfaces/Registration.md)\<`T`\>

Registers a service.

#### Type Parameters

##### T

`T`

The type of the service.

#### Parameters

##### identifier

[`Identifier`](../type-aliases/Identifier.md)\<`T`\>

The class that identifies this service. This class
identifier must be used to get the service from the container or when
defining it as a dependency.

#### Returns

[`Registration`](../interfaces/Registration.md)\<`T`\>

***

### registerAndUse()

> **registerAndUse**\<`T`, `N`\>(`newable`): [`ConfigurableRegistration`](../interfaces/ConfigurableRegistration.md) & [`WithScopeChange`](../interfaces/WithScopeChange.md) & [`WithDependencies`](../interfaces/WithDependencies.md)\<`ConstructorParameters`\<`N`\>\>

Alias for `.register(newable).use(newable)`.

#### Type Parameters

##### T

`T`

The type of the service.

##### N

`N` *extends* [`Newable`](../interfaces/Newable.md)\<`T`\> = [`Newable`](../interfaces/Newable.md)\<`T`\>

The class of the service. It is inferred from `newable`,
and lets `withDependencies` check the constructor parameters.

#### Parameters

##### newable

`N`

The concrete class implementation to be registered as itself.

#### Returns

[`ConfigurableRegistration`](../interfaces/ConfigurableRegistration.md) & [`WithScopeChange`](../interfaces/WithScopeChange.md) & [`WithDependencies`](../interfaces/WithDependencies.md)\<`ConstructorParameters`\<`N`\>\>

***

### unregister()

> **unregister**\<`T`\>(`identifier`): `void`

Unregister previously registered service.

#### Type Parameters

##### T

`T`

The type of the service.

#### Parameters

##### identifier

[`Identifier`](../type-aliases/Identifier.md)\<`T`\>

The class that identifies this service to be unregistered.

#### Returns

`void`
