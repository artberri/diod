[**DIOD v4.0.0**](../README.md)

***

# Type Alias: DependencyIdentifiers\<A\>

> **DependencyIdentifiers**\<`A`\> = `{ readonly [K in keyof A]: Abstract<A[K]> }`

The identifiers to inject into a constructor, one per parameter and in the
same order. Each identifier must provide the type of its parameter.

## Type Parameters

### A

`A` *extends* readonly `unknown`[]

The types of the constructor parameters.
