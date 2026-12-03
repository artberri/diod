import { Clock } from './clock'
import { Logger } from './logger'

export type Session = { id: string; accountId: string }
export type Account = { id: string; email: string }

export abstract class Repository<E> {
	public abstract findById(id: string): E | undefined
}

export abstract class SessionRepository extends Repository<Session> {}

export abstract class AccountRepository extends Repository<Account> {}

export class InMemorySessionRepository implements SessionRepository {
	public findById(id: string): Session | undefined {
		return { id, accountId: 'account' }
	}
}

export class SignOut {
	public constructor(
		public readonly sessions: SessionRepository,
		public readonly clock: Clock,
		public readonly logger: Logger,
	) {}
}

export class LoadAccount {
	public constructor(public readonly accounts: AccountRepository) {}
}

export class Greeter {
	public constructor(
		public readonly logger: Logger,
		public readonly greeting: string = 'Hello',
	) {}
}
