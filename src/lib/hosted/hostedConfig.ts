/** The two public build-time settings that turn the hosted tier on. */
export interface HostedConfig {
  /** Project address, for example https://abcdefgh.supabase.co. */
  supabaseUrl: string
  /** Publishable key. Safe to ship in the browser bundle. */
  supabasePublishableKey: string
}

/**
 * Reads the two public hosted settings from build-time environment values.
 *
 * @param env - Environment record to read. Defaults to import.meta.env.
 * @returns The settings, or null when either value is missing.
 */
export function readHostedConfig(
  env: Record<string, string | undefined> = import.meta.env,
): HostedConfig | null {
  const supabaseUrl = env.VITE_SUPABASE_URL?.trim()
  const supabasePublishableKey = env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
  if (!supabaseUrl || !supabasePublishableKey) return null
  return { supabaseUrl, supabasePublishableKey }
}
