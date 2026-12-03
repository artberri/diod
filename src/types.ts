/**
 * Represents a newable class.
 * @typeParam T Class type.
 */

// oxlint-disable-next-line typescript/no-unsafe-function-type -- identifiers are classes, so they inherit Function members such as name
export interface Newable<T> extends Function {
	// oxlint-disable-next-line typescript/no-explicit-any, typescript/prefer-function-type -- unknown[] would reject constructors with typed parameters, and a function type can't extend Function
	new (...args: any[]): T
}

/**
 * Represents an abstract class.
 * @typeParam T Class type.
 */

// oxlint-disable-next-line typescript/no-unsafe-function-type -- abstract classes are functions at runtime, so they inherit Function members such as name
export interface Abstract<T> extends Function {
	prototype: T
}

/**
 * Service identifier. Can be a concrete implementation or an abstraction.
 * @typeParam T Class type.
 */
export type Identifier<T> = Newable<T> | Abstract<T>

/**
 * Creates, wires dependencies and manages lifetime for a set of services.
 * Instances of Container are created by a {@link ContainerBuilder}.
 */
export interface Container {
	/**
	 * Gets the service object of the registered identifier.
	 * @param identifier Class of the service to get.
	 * @typeParam T The type of the service.
	 * @returns
	 */
	get<T>(identifier: Identifier<T>): T
	/**
	 * Returns service ids for a given tag.
	 * @param tag The tag name.
	 * @typeParam T The type of the returned services.
	 * @returns An array of service identifiers tagged with the given tag.
	 */
	findTaggedServiceIdentifiers<T = unknown>(tag: string): Identifier<T>[]
}

/**
 * Represents a factory to create instances of a class.
 * The {@link Container } will be passed to the registered factory to be able to
 * get any other service.
 * @typeParam T Class type.
 */
export type Factory<T> = (container: Container) => T

/**
 * Represents an instance of a class.
 * @typeParam T Class type.
 */
export type Instance<T> = T & object

/**
 * Options for the {@link Container} build method.
 */
export type BuildOptions = {
	/** Whether to autowire dependencies based on types or not. Default value: `true`.  */
	autowire?: boolean
}

/**
 * Configuration that allows scope change
 */
export interface ConfigurableRegistration {
	/**
	 * The service can be used as a dependency and it can be queried from the container.
	 * @returns
	 */
	public(): this
	/**
	 * The service can only be used as a dependency and it can't be queried from the container.
	 * @returns
	 */
	private(): this
	/**
	 * Tag the service (the tag will be added to previously added tags if there are).
	 * @returns
	 */
	addTag(tag: string): this
}

export interface WithScopeChange {
	/**
	 * Configure the service so that always gets a new instance.
	 * @returns
	 */
	asTransient(): this
	/**
	 * Configure the service so that always gets the same, shared instance.
	 * @returns
	 */
	asSingleton(): this
	/**
	 * Configure the service so that one instance is shared within a single
	 * {@link Container}.get call: the service and every dependency created to
	 * resolve it get the same instance. It is not tied to an HTTP request.
	 * @returns
	 */
	asInstancePerRequest(): this
}

/**
 * The identifiers to inject into a constructor, one per parameter and in the
 * same order. Each identifier must provide the type of its parameter.
 * @typeParam A The types of the constructor parameters.
 */
export type DependencyIdentifiers<A extends readonly unknown[]> = {
	readonly [K in keyof A]: Abstract<A[K]>
}

/**
 * Configuration that allows to manage dependencies manually
 * @typeParam A The types of the constructor parameters.
 */
export interface WithDependencies<A extends readonly unknown[] = unknown[]> {
	/**
	 * Declare class dependencies manually
	 * @param dependencies List of class dependency identifiers to inject in
	 * order to the constructor. In TypeScript, the list is checked against the
	 * constructor parameters: a wrong order, a wrong type or a wrong count is a
	 * compile error.
	 * @returns
	 */
	withDependencies(dependencies: DependencyIdentifiers<A>): this
}

export interface Registration<T> {
	/**
	 * Configure the class implementation that the identifier will provide.
	 * @param newable The implementation that the identifier will provide.
	 * @typeParam N The class of the implementation.
	 * @returns Configuration fluent API for classes
	 */
	useClass<N extends Newable<T>>(
		newable: N,
	): ConfigurableRegistration &
		WithScopeChange &
		WithDependencies<ConstructorParameters<N>>

	/**
	 * Configure the class implementation that the identifier will provide.
	 * Alias of `useClass`.
	 * @param newable The implementation that the identifier will provide.
	 * @typeParam N The class of the implementation.
	 * @returns Configuration fluent API for classes
	 */
	use<N extends Newable<T>>(
		newable: N,
	): ConfigurableRegistration &
		WithScopeChange &
		WithDependencies<ConstructorParameters<N>>

	/**
	 * Configure the instance that the identifier will provide.
	 * @param instance The instance that the identifier will provide.
	 * @returns Configuration fluent API for instances
	 */
	useInstance(instance: Instance<T>): ConfigurableRegistration

	/**
	 * Configure a factory that returns the instance that the identifier will provide.
	 * @param factory The factory that will be executed when the identifier is requested.
	 * @returns Configuration fluent API for factories
	 */
	useFactory(factory: Factory<T>): ConfigurableRegistration & WithScopeChange
}
