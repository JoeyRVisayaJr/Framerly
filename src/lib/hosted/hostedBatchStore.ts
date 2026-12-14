/**
 * Identity providers an Organizer can sign in with. The names match the
 * Supabase Auth provider identifiers.
 */
export type SignInProvider = 'github' | 'google'

/**
 * A signed-in Organizer's Account as the app displays it.
 */
export interface HostedAccount {
  /** Stable identifier of the Account, equal to the Supabase user id. */
  id: string
  /** Display name taken from the provider profile. */
  name: string
}

/**
 * The one seam between the app and the hosted tier. Ticket 01 covers Account
 * state; later tickets add Hosted Batch and Share Link operations here.
 */
export interface HostedBatchStore {
  /**
   * Reads the signed-in Organizer's Account.
   *
   * @returns The Account, or null when no Organizer is signed in.
   */
  getAccount(): Promise<HostedAccount | null>
  /**
   * Subscribes to Account changes.
   *
   * @param listener - Called with the new Account, or null after signing out.
   * @returns A function that stops the subscription.
   */
  onAccountChange(listener: (account: HostedAccount | null) => void): () => void
  /**
   * Starts signing in with the given provider.
   *
   * @param provider - The identity provider to sign in with.
   * @throws When the store cannot start the sign-in.
   */
  signIn(provider: SignInProvider): Promise<void>
  /**
   * Signs the Organizer out, returning to the anonymous app.
   *
   * @throws When the store cannot sign out.
   */
  signOut(): Promise<void>
}
