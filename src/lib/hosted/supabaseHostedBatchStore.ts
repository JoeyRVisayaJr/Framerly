import type { HostedAccount, HostedBatchStore, SignInProvider } from './hostedBatchStore'

/** Minimal user shape needed to derive the Account display name. */
export interface HostedAuthUser {
  /** Supabase user id. */
  id: string
  /** Email address from the provider, when present. */
  email?: string | null
  /** Profile metadata returned by the provider. */
  user_metadata?: Record<string, unknown> | null
}

/** Minimal session shape needed to map an Account. */
export interface HostedAuthSession {
  /** The signed-in user. */
  user: HostedAuthUser
}

/** Minimal error shape returned by Supabase Auth. */
export interface HostedAuthError {
  /** Human-readable error message. */
  message: string
}

/**
 * Minimal Supabase Auth surface the adapter depends on, so tests can stub the
 * client and assert the calls made without a live project.
 */
export interface HostedAuthClient {
  auth: {
    getSession(): Promise<{
      data: { session: HostedAuthSession | null }
      error: HostedAuthError | null
    }>
    signInWithOAuth(input: {
      provider: SignInProvider
      options?: { redirectTo?: string }
    }): Promise<{ error: HostedAuthError | null }>
    signOut(): Promise<{ error: HostedAuthError | null }>
    onAuthStateChange(
      listener: (event: string, session: HostedAuthSession | null) => void,
    ): { data: { subscription: { unsubscribe(): void } } }
  }
}

/** Options for the Supabase-backed Hosted Batch store. */
export interface SupabaseHostedBatchStoreOptions {
  /** Address the provider returns the Organizer to. Defaults to the current origin. */
  redirectTo?: string
}

function metadataText(
  metadata: Record<string, unknown> | null | undefined,
  key: string,
): string | null {
  const value = metadata?.[key]
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

function accountNameFromUser(user: HostedAuthUser): string {
  const metadata = user.user_metadata
  return (
    metadataText(metadata, 'full_name') ??
    metadataText(metadata, 'name') ??
    metadataText(metadata, 'user_name') ??
    metadataText(metadata, 'preferred_username') ??
    metadataText(metadata, 'email') ??
    (typeof user.email === 'string' && user.email.trim().length > 0
      ? user.email.trim()
      : null) ??
    'Organizer'
  )
}

function accountFromSession(session: HostedAuthSession | null): HostedAccount | null {
  if (!session) return null
  return { id: session.user.id, name: accountNameFromUser(session.user) }
}

function throwOnError(error: HostedAuthError | null): void {
  if (error) throw new Error(error.message)
}

/**
 * Creates a Hosted Batch store backed by Supabase Auth.
 *
 * @param client - Supabase client (or a minimal stub) used for Account state.
 * @param options - Optional redirect address after provider sign-in.
 * @returns A HostedBatchStore that reads and updates the Supabase session.
 */
export function createSupabaseHostedBatchStore(
  client: HostedAuthClient,
  options: SupabaseHostedBatchStoreOptions = {},
): HostedBatchStore {
  const redirectTo =
    options.redirectTo ?? (typeof window !== 'undefined' ? window.location.origin : undefined)

  return {
    async getAccount() {
      const { data, error } = await client.auth.getSession()
      throwOnError(error)
      return accountFromSession(data.session)
    },
    onAccountChange(listener) {
      const { data } = client.auth.onAuthStateChange((_event, session) => {
        listener(accountFromSession(session))
      })
      return () => data.subscription.unsubscribe()
    },
    async signIn(provider) {
      const { error } = await client.auth.signInWithOAuth({
        provider,
        options: redirectTo ? { redirectTo } : undefined,
      })
      throwOnError(error)
    },
    async signOut() {
      const { error } = await client.auth.signOut()
      throwOnError(error)
    },
  }
}
