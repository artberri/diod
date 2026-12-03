[**DIOD v4.1.0**](../README.md)

***

# Interface: Registration\<T\>

## Type Parameters

### T

`T`

## Methods

### use()

> **use**\<`N`\>(`newable`): [`ConfigurableRegistration`](ConfigurableRegistration.md) & [`WithScopeChange`](WithScopeChange.md) & [`WithDependencies`](WithDependencies.md)\<`ConstructorParameters`\<`N`\>\>

Configure the class implementation that the identifier will provide.
Alias of `useClass`.

#### Type Parameters

##### N

`N` *extends* [`Newable`](Newable.md)\<`T`\>

The class of the implementation.

#### Parameters

##### newable

`N`

The implementation that the identifier will provide.

#### Returns

[`ConfigurableRegistration`](ConfigurableRegistration.md) & [`WithScopeChange`](WithScopeChange.md) & [`WithDependencies`](WithDependencies.md)\<`ConstructorParameters`\<`N`\>\>

Configuration fluent API for classes

***

### useClass()

> **useClass**\<`N`\>(`newable`): [`ConfigurableRegistration`](ConfigurableRegistration.md) & [`WithScopeChange`](WithScopeChange.md) & [`WithDependencies`](WithDependencies.md)\<`ConstructorParameters`\<`N`\>\>

Configure the class implementation that the identifier will provide.

#### Type Parameters

##### N

`N` *extends* [`Newable`](Newable.md)\<`T`\>

The class of the implementation.

#### Parameters

##### newable

`N`

The implementation that the identifier will provide.

#### Returns

[`ConfigurableRegistration`](ConfigurableRegistration.md) & [`WithScopeChange`](WithScopeChange.md) & [`WithDependencies`](WithDependencies.md)\<`ConstructorParameters`\<`N`\>\>

Configuration fluent API for classes

***

### useFactory()

> **useFactory**(`factory`): [`ConfigurableRegistration`](ConfigurableRegistration.md) & [`WithScopeChange`](WithScopeChange.md)

Configure a factory that returns the instance that the identifier will provide.

#### Parameters

##### factory

[`Factory`](../type-aliases/Factory.md)\<`T`\>

The factory that will be executed when the identifier is requested.

#### Returns

[`ConfigurableRegistration`](ConfigurableRegistration.md) & [`WithScopeChange`](WithScopeChange.md)

Configuration fluent API for factories

***

### useInstance()

> **useInstance**(`instance`): [`ConfigurableRegistration`](ConfigurableRegistration.md)

Configure the instance that the identifier will provide.

#### Parameters

##### instance

[`Instance`](../type-aliases/Instance.md)\<`T`\>

The instance that the identifier will provide.

#### Returns

[`ConfigurableRegistration`](ConfigurableRegistration.md)

Configuration fluent API for instances
