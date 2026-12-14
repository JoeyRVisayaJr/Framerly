import { describe, expect, it } from 'vitest'
import { readHostedConfig } from './hostedConfig'

describe('readHostedConfig', () => {
  it('reads both public settings and trims whitespace', () => {
    expect(
      readHostedConfig({
        VITE_SUPABASE_URL: ' https://abcdefgh.supabase.co ',
        VITE_SUPABASE_PUBLISHABLE_KEY: ' sb_publishable_test ',
      }),
    ).toEqual({
      supabaseUrl: 'https://abcdefgh.supabase.co',
      supabasePublishableKey: 'sb_publishable_test',
    })
  })

  it('returns null when either public setting is missing', () => {
    expect(
      readHostedConfig({
        VITE_SUPABASE_URL: 'https://abcdefgh.supabase.co',
        VITE_SUPABASE_PUBLISHABLE_KEY: '',
      }),
    ).toBeNull()
    expect(readHostedConfig({ VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test' })).toBeNull()
    expect(readHostedConfig({})).toBeNull()
  })
})
