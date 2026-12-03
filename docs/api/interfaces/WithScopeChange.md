[**DIOD v4.0.0**](../README.md)

***

# Interface: WithScopeChange

## Methods

### asInstancePerRequest()

> **asInstancePerRequest**(): `this`

Configure the service so that one instance is shared within a single
[Container](Container.md).get call: the service and every dependency created to
resolve it get the same instance. It is not tied to an HTTP request.

#### Returns

`this`

***

### asSingleton()

> **asSingleton**(): `this`

Configure the service so that always gets the same, shared instance.

#### Returns

`this`

***

### asTransient()

> **asTransient**(): `this`

Configure the service so that always gets a new instance.

#### Returns

`this`
