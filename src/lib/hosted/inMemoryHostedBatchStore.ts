import type { HostedAccount, HostedBatchStore, SignInProvider } from './hostedBatchStore'

/** Options for the in-memory Hosted Batch store. */
export interface InMemoryHostedBatchStoreOptions {
  /** Display name reported once signed in. Defaults to 'Organizer'. */
  accountName?: string
  /** Account to start signed in with, to simulate a session that survived a refresh. */
  initialAccount?: HostedAccount | null
}

/**
 * Creates an in-memory Hosted Batch store for tests and offline work.
 *
 * @param options - Optional starting Account and display name.
 * @returns A HostedBatchStore whose Account lives only in memory.
 */
export function createInMemoryHostedBatchStore(
  options: InMemoryHostedBatchStoreOptions = {},
): HostedBatchStore {
  const { accountName = 'Organizer', initialAccount = null } = options
  let account: HostedAccount | null = initialAccount
  const listeners = new Set<(account: HostedAccount | null) => void>()

  const notify = (next: HostedAccount | null) => {
    account = next
    for (const listener of listeners) listener(account)
  }

  return {
    async getAccount() {
      return account
    },
    onAccountChange(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    async signIn(provider: SignInProvider) {
      notify({ id: `${provider}-account`, name: accountName })
    },
    async signOut() {
      notify(null)
    },
  }
}
