[**DIOD v4.1.0**](../README.md)

***

# Interface: WithDependencies\<A\>

Configuration that allows to manage dependencies manually

## Type Parameters

### A

`A` *extends* readonly `unknown`[] = `unknown`[]

The types of the constructor parameters.

## Methods

### withDependencies()

> **withDependencies**(`dependencies`): `this`

Declare class dependencies manually

#### Parameters

##### dependencies

[`DependencyIdentifiers`](../type-aliases/DependencyIdentifiers.md)\<`A`\>

List of class dependency identifiers to inject in
order to the constructor. In TypeScript, the list is checked against the
constructor parameters: a wrong order, a wrong type or a wrong count is a
compile error.

#### Returns

`this`
