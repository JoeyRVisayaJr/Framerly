/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Supabase project address, supplied at build time. */
  readonly VITE_SUPABASE_URL?: string
  /** Supabase publishable key, safe to ship in the browser bundle. */
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
