import { createClient } from '@supabase/supabase-js'
import type { HostedBatchStore } from './hostedBatchStore'
import { readHostedConfig } from './hostedConfig'
import { createSupabaseHostedBatchStore } from './supabaseHostedBatchStore'

export * from './hostedBatchStore'
export * from './hostedConfig'
export * from './inMemoryHostedBatchStore'
export * from './supabaseHostedBatchStore'

function createDefaultHostedBatchStore(): HostedBatchStore | null {
  const config = readHostedConfig()
  if (!config) return null
  const client = createClient(config.supabaseUrl, config.supabasePublishableKey)
  return createSupabaseHostedBatchStore(client)
}

/**
 * The app's default Hosted Batch store, or null when the two public settings
 * are absent so the app stays fully anonymous and offline.
 */
export const defaultHostedBatchStore: HostedBatchStore | null = createDefaultHostedBatchStore()
