import { describe, expect, it, vi } from 'vitest'
import {
  createSupabaseHostedBatchStore,
  type HostedAuthClient,
  type HostedAuthSession,
} from './supabaseHostedBatchStore'

function createStubClient(session: HostedAuthSession | null = null) {
  let listener: ((event: string, session: HostedAuthSession | null) => void) | null = null
  const unsubscribe = vi.fn()
  const client: HostedAuthClient = {
    auth: {
      getSession: vi.fn(async () => ({ data: { session }, error: null })),
      signInWithOAuth: vi.fn(async () => ({ error: null })),
      signOut: vi.fn(async () => ({ error: null })),
      onAuthStateChange: vi.fn((nextListener) => {
        listener = nextListener
        return { data: { subscription: { unsubscribe } } }
      }),
    },
  }
  return {
    client,
    unsubscribe,
    emitEvent: (event: string, next: HostedAuthSession | null) => listener?.(event, next),
  }
}

describe('createSupabaseHostedBatchStore', () => {
  it('maps a GitHub session to the Account display name', async () => {
    const { client } = createStubClient({
      user: {
        id: 'user-1',
        user_metadata: { full_name: 'The Octocat', user_name: 'octocat' },
      },
    })
    const store = createSupabaseHostedBatchStore(client)
    await expect(store.getAccount()).resolves.toEqual({ id: 'user-1', name: 'The Octocat' })
  })

  it('maps a Google session to the Account display name', async () => {
    const { client } = createStubClient({
      user: {
        id: 'user-2',
        user_metadata: { full_name: 'Joey Visaya', email: 'joey@gmail.com' },
      },
    })
    const store = createSupabaseHostedBatchStore(client)
    await expect(store.getAccount()).resolves.toEqual({ id: 'user-2', name: 'Joey Visaya' })
  })

  it('falls back to username, then email, then a generic label', async () => {
    const withUsername = createStubClient({
      user: { id: 'u1', user_metadata: { user_name: 'octocat' } },
    })
    await expect(
      createSupabaseHostedBatchStore(withUsername.client).getAccount(),
    ).resolves.toEqual({ id: 'u1', name: 'octocat' })

    const withEmail = createStubClient({
      user: { id: 'u2', email: 'joey@gmail.com', user_metadata: {} },
    })
    await expect(createSupabaseHostedBatchStore(withEmail.client).getAccount()).resolves.toEqual({
      id: 'u2',
      name: 'joey@gmail.com',
    })

    const bare = createStubClient({ user: { id: 'u3', user_metadata: {} } })
    await expect(createSupabaseHostedBatchStore(bare.client).getAccount()).resolves.toEqual({
      id: 'u3',
      name: 'Organizer',
    })
  })

  it('returns null when no session exists', async () => {
    const { client } = createStubClient(null)
    const store = createSupabaseHostedBatchStore(client)
    await expect(store.getAccount()).resolves.toBeNull()
  })

  it('starts GitHub and Google sign-in with the configured redirect address', async () => {
    const { client } = createStubClient()
    const store = createSupabaseHostedBatchStore(client, {
      redirectTo: 'https://framerly.vercel.app',
    })
    await store.signIn('github')
    await store.signIn('google')
    expect(client.auth.signInWithOAuth).toHaveBeenNthCalledWith(1, {
      provider: 'github',
      options: { redirectTo: 'https://framerly.vercel.app' },
    })
    expect(client.auth.signInWithOAuth).toHaveBeenNthCalledWith(2, {
      provider: 'google',
      options: { redirectTo: 'https://framerly.vercel.app' },
    })
  })

  it('throws the provider error when sign-in cannot start', async () => {
    const { client } = createStubClient()
    vi.mocked(client.auth.signInWithOAuth).mockResolvedValueOnce({
      error: { message: 'provider is not enabled' },
    })
    const store = createSupabaseHostedBatchStore(client)
    await expect(store.signIn('google')).rejects.toThrow('provider is not enabled')
  })

  it('signs out through the auth client', async () => {
    const { client } = createStubClient()
    const store = createSupabaseHostedBatchStore(client)
    await store.signOut()
    expect(client.auth.signOut).toHaveBeenCalledTimes(1)
  })

  it('reports Account changes until the subscription is stopped', () => {
    const { client, emitEvent, unsubscribe } = createStubClient()
    const store = createSupabaseHostedBatchStore(client)
    const listener = vi.fn()
    const stop = store.onAccountChange(listener)

    emitEvent('SIGNED_IN', {
      user: { id: 'u1', user_metadata: { full_name: 'Joey Visaya' } },
    })
    expect(listener).toHaveBeenCalledWith({ id: 'u1', name: 'Joey Visaya' })

    emitEvent('SIGNED_OUT', null)
    expect(listener).toHaveBeenLastCalledWith(null)

    stop()
    expect(unsubscribe).toHaveBeenCalledTimes(1)
  })

  it('keeps the Account current when the session refreshes without a reload', () => {
    const { client, emitEvent } = createStubClient()
    const store = createSupabaseHostedBatchStore(client)
    const listener = vi.fn()
    store.onAccountChange(listener)

    emitEvent('TOKEN_REFRESHED', {
      user: { id: 'u1', user_metadata: { full_name: 'Joey Visaya' } },
    })

    expect(listener).toHaveBeenCalledWith({ id: 'u1', name: 'Joey Visaya' })
  })
})
