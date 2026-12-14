import { useCallback, useEffect, useState } from 'react'
import {
  defaultHostedBatchStore,
  type HostedAccount,
  type HostedBatchStore,
  type SignInProvider,
} from '../lib/hosted'

/** Options for useHostedAccount. */
export interface UseHostedAccountOptions {
  /**
   * Store backing sign-in. Defaults to the app's default Hosted Batch store;
   * pass null to disable hosted controls (for example in a build with no
   * hosted settings).
   */
  store?: HostedBatchStore | null
}

/** Result of useHostedAccount. */
export interface UseHostedAccountResult {
  /** Signed-in Organizer's Account, or null when anonymous. */
  account: HostedAccount | null
  /** True while the initial Account lookup is in flight. */
  loading: boolean
  /** Error message from the last sign-in or sign-out attempt. */
  error: string | null
  /** Starts signing in with the chosen provider. */
  signIn: (provider: SignInProvider) => void
  /** Signs the current Organizer out. */
  signOut: () => void
}

function messageFromError(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback
}

/**
 * Reads and updates the signed-in Organizer's Account through a HostedBatchStore.
 *
 * @param options - Optional injected store; defaults to the app's hosted store.
 * @returns The current Account plus sign-in and sign-out actions.
 */
export function useHostedAccount(options: UseHostedAccountOptions = {}): UseHostedAccountResult {
  const { store = defaultHostedBatchStore } = options
  const [account, setAccount] = useState<HostedAccount | null>(null)
  const [loading, setLoading] = useState(store !== null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!store) {
      setAccount(null)
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)
    void store.getAccount().then(
      (next) => {
        if (cancelled) return
        setAccount(next)
        setLoading(false)
      },
      (caught: unknown) => {
        if (cancelled) return
        setError(messageFromError(caught, 'Could not load the Account.'))
        setLoading(false)
      },
    )
    const unsubscribe = store.onAccountChange((next) => {
      if (!cancelled) setAccount(next)
    })

    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [store])

  const run = useCallback((action: () => Promise<void>, fallback: string) => {
    setError(null)
    void action().catch((caught: unknown) => {
      setError(messageFromError(caught, fallback))
    })
  }, [])

  const signIn = useCallback(
    (provider: SignInProvider) => {
      if (!store) return
      run(() => store.signIn(provider), 'Could not start sign-in.')
    },
    [run, store],
  )

  const signOut = useCallback(() => {
    if (!store) return
    run(() => store.signOut(), 'Could not sign out.')
  }, [run, store])

  return { account, loading, error, signIn, signOut }
}
