import type { HostedAccount, SignInProvider } from '../lib/hosted'

/** Props for AccountControl. */
export interface AccountControlProps {
  /** Signed-in Account, or null when anonymous. */
  account: HostedAccount | null
  /** Starts sign-in with the chosen provider. */
  onSignIn: (provider: SignInProvider) => void
  /** Signs the Organizer out. */
  onSignOut: () => void
  /** Error from the last sign-in or sign-out attempt. */
  error?: string | null
}

const buttonClass =
  'rounded-xl border border-neutral-700 px-4 py-2 text-sm font-semibold text-neutral-100 transition-transform active:scale-[0.98]'

/**
 * AccountControl: shows the signed-in Account name and a Sign out button, or
 * the GitHub and Google sign-in buttons when anonymous.
 */
export function AccountControl({ account, onSignIn, onSignOut, error }: AccountControlProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
      {account ? (
        <>
          <span className="text-neutral-300">
            Signed in as <span className="font-semibold text-neutral-50">{account.name}</span>
          </span>
          <button type="button" onClick={onSignOut} className={buttonClass}>
            Sign out
          </button>
        </>
      ) : (
        <>
          <span className="text-neutral-300">Sign in to share a Batch.</span>
          <button type="button" onClick={() => onSignIn('github')} className={buttonClass}>
            Continue with GitHub
          </button>
          <button type="button" onClick={() => onSignIn('google')} className={buttonClass}>
            Continue with Google
          </button>
        </>
      )}
      {error && (
        <p
          role="alert"
          className="w-full rounded-xl border border-red-500/40 bg-red-950/60 px-4 py-3 text-red-200"
        >
          {error}
        </p>
      )}
    </div>
  )
}
