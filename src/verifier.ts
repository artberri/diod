import type { ServiceData, ServiceListMetadata } from './internal-types'
import type { Abstract } from './types'

const verifyMetadata = <T>(
	identifier: Abstract<T>,
	metadata: ServiceData<T>,
	services: ServiceListMetadata,
): void => {
	const missing: string[] = []
	for (const dependencyIdentifier of metadata.dependencies) {
		if (!services.has(dependencyIdentifier)) {
			missing.push(dependencyIdentifier.name)
		}
	}

	if (missing.length > 0) {
		throw new Error(
			`Service not registered for the following dependencies of ${
				identifier.name
			}: ${missing.join(', ')}`,
		)
	}
}

const verifyCircularDependencies = (services: ServiceListMetadata): void => {
	const verified = new Set<Abstract<unknown>>()
	const path: Abstract<unknown>[] = []
	const visit = (identifier: Abstract<unknown>): void => {
		if (verified.has(identifier)) {
			return
		}
		const index = path.indexOf(identifier)
		if (index >= 0) {
			throw new Error(
				`Circular dependency detected: ${[...path.slice(index), identifier]
					.map((id) => id.name)
					.join(' -> ')}`,
			)
		}
		path.push(identifier)
		const metadata = services.get(identifier) as ServiceData<unknown>
		for (const dependencyIdentifier of metadata.dependencies) {
			visit(dependencyIdentifier)
		}
		path.pop()
		verified.add(identifier)
	}

	for (const identifier of services.keys()) {
		visit(identifier)
	}
}

const verifyAllServices = (
	services: ServiceListMetadata,
	callback: (
		identifier: Abstract<unknown>,
		metadata: ServiceData<unknown>,
		services: ServiceListMetadata,
	) => void,
): void => {
	for (const [identifier, metadata] of services) {
		callback(identifier, metadata, services)
	}
}

export const verify = (services: ServiceListMetadata): void => {
	verifyAllServices(services, verifyMetadata)
	verifyCircularDependencies(services)
}
