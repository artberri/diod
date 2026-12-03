import 'reflect-metadata'
import { expect, expectTypeOf, test } from 'vitest'
import { ContainerBuilder } from '../src/diod'
import type { Abstract } from '../src/diod'
import { Clock } from './fixtures/clock'
import { ConsoleLogger } from './fixtures/console-logger'
import { Logger } from './fixtures/logger'
import {
	Greeter,
	InMemorySessionRepository,
	LoadAccount,
	SessionRepository,
	SignOut,
} from './fixtures/sessions'

const registerDependencies = (builder: ContainerBuilder): void => {
	builder.register(SessionRepository).use(InMemorySessionRepository)
	builder.registerAndUse(Clock).withDependencies([])
	builder.register(Logger).use(ConsoleLogger)
}

test('injects the declared dependencies in constructor order', () => {
	// Arrange
	const builder = new ContainerBuilder()
	registerDependencies(builder)
	builder
		.registerAndUse(SignOut)
		.withDependencies([SessionRepository, Clock, Logger])
	const container = builder.build({ autowire: false })

	// Act
	const signOut = container.get(SignOut)

	// Assert
	expect(signOut.sessions).toBeInstanceOf(InMemorySessionRepository)
	expect(signOut.clock).toBeInstanceOf(Clock)
	expect(signOut.logger).toBeInstanceOf(ConsoleLogger)
})

test('accepts a readonly list of dependencies', () => {
	// Arrange
	const builder = new ContainerBuilder()
	registerDependencies(builder)
	const dependencies = [SessionRepository, Clock, Logger] as const
	builder.register(SignOut).use(SignOut).withDependencies(dependencies)
	const container = builder.build({ autowire: false })

	// Act
	const signOut = container.get(SignOut)

	// Assert
	expect(signOut.logger).toBeInstanceOf(ConsoleLogger)
})

test('does not require dependencies for parameters with a default value', () => {
	// Arrange
	const builder = new ContainerBuilder()
	registerDependencies(builder)
	builder.registerAndUse(Greeter).withDependencies([Logger])
	const container = builder.build({ autowire: false })

	// Act
	const greeter = container.get(Greeter)

	// Assert
	expect(greeter.greeting).toBe('Hello')
})

test('types the dependencies after the constructor parameters', () => {
	const builder = new ContainerBuilder()

	expectTypeOf(builder.registerAndUse(SignOut).withDependencies)
		.parameter(0)
		.toEqualTypeOf<
			readonly [
				sessions: Abstract<SessionRepository>,
				clock: Abstract<Clock>,
				logger: Abstract<Logger>,
			]
		>()
	expectTypeOf(builder.register(Logger).use(ConsoleLogger).withDependencies)
		.parameter(0)
		.toEqualTypeOf<readonly []>()
})

test('rejects dependencies that do not match the constructor at compile time', () => {
	const signOut = () => new ContainerBuilder().registerAndUse(SignOut)
	const loadAccount = () => new ContainerBuilder().registerAndUse(LoadAccount)
	const ok = [SessionRepository, Clock, ConsoleLogger] as const
	const wrongOrder = [SessionRepository, Logger, Clock] as const
	const tooFew = [SessionRepository, Clock] as const
	const tooMany = [SessionRepository, Clock, Logger, Logger] as const
	const mutable = [SessionRepository, Clock, Logger]

	// A concrete class can be passed where its abstraction is expected
	signOut().withDependencies(ok)
	// @ts-expect-error Logger is not a Clock
	signOut().withDependencies(wrongOrder)
	// @ts-expect-error the logger is missing
	signOut().withDependencies(tooFew)
	// @ts-expect-error one dependency too many
	signOut().withDependencies(tooMany)
	// @ts-expect-error a mutable array has no fixed length
	signOut().withDependencies(mutable)
	// @ts-expect-error a SessionRepository is not an AccountRepository
	loadAccount().withDependencies([SessionRepository])
})
