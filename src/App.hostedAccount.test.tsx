import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { createInMemoryHostedBatchStore } from './lib/hosted'
import { defaultFramePresetStore } from './lib/storage'

vi.mock('./lib/picture/pictureDecode', () => ({
  decodePictureFile: vi.fn(),
}))

vi.mock('./lib/picture/pictureExport', () => ({
  downloadFramedPicture: vi.fn(),
}))

beforeEach(async () => {
  await defaultFramePresetStore.clear()
})

afterEach(async () => {
  window.localStorage.clear()
  await defaultFramePresetStore.clear()
})

async function expectSignedInAs(name: string) {
  expect(await screen.findByText(name)).toBeInTheDocument()
  expect(screen.getByText(/signed in as/i)).toBeInTheDocument()
}

describe('App hosted Account', () => {
  it('shows the GitHub and Google sign-in buttons when anonymous', async () => {
    const store = createInMemoryHostedBatchStore({ accountName: 'Joey' })
    render(<App hostedStore={store} />)

    expect(
      await screen.findByRole('button', { name: /continue with github/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue with google/i })).toBeInTheDocument()
  })

  it('signs in with GitHub and shows the Account name', async () => {
    const store = createInMemoryHostedBatchStore({ accountName: 'Joey' })
    const signIn = vi.spyOn(store, 'signIn')
    render(<App hostedStore={store} />)

    fireEvent.click(await screen.findByRole('button', { name: /continue with github/i }))

    await expectSignedInAs('Joey')
    expect(signIn).toHaveBeenCalledWith('github')
  })

  it('signs in with Google and shows the Account name', async () => {
    const store = createInMemoryHostedBatchStore({ accountName: 'Joey' })
    const signIn = vi.spyOn(store, 'signIn')
    render(<App hostedStore={store} />)

    fireEvent.click(await screen.findByRole('button', { name: /continue with google/i }))

    await expectSignedInAs('Joey')
    expect(signIn).toHaveBeenCalledWith('google')
  })

  it('returns to the anonymous state when the Organizer signs out', async () => {
    const store = createInMemoryHostedBatchStore({ accountName: 'Joey' })
    render(<App hostedStore={store} />)

    fireEvent.click(await screen.findByRole('button', { name: /continue with github/i }))
    fireEvent.click(await screen.findByRole('button', { name: /sign out/i }))

    expect(
      await screen.findByRole('button', { name: /continue with github/i }),
    ).toBeInTheDocument()
    expect(screen.queryByText(/signed in as/i)).not.toBeInTheDocument()
  })

  it('keeps the Organizer signed in across a remount with the same store', async () => {
    const store = createInMemoryHostedBatchStore({ accountName: 'Joey' })
    const { unmount } = render(<App hostedStore={store} />)

    fireEvent.click(await screen.findByRole('button', { name: /continue with github/i }))
    await expectSignedInAs('Joey')
    unmount()

    render(<App hostedStore={store} />)
    await expectSignedInAs('Joey')
    expect(
      screen.queryByRole('button', { name: /continue with github/i }),
    ).not.toBeInTheDocument()
  })

  it('shows no Account controls when the hosted tier is not configured', () => {
    render(<App hostedStore={null} />)
    expect(screen.getByRole('heading', { name: /framerly/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /continue with/i })).not.toBeInTheDocument()
  })
})
