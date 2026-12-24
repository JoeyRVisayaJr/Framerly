# 01: Deployed Shell with GitHub and Google Sign-In

**What to build:** The app runs at a public address on a free static host, backed by a Supabase project, and an Organizer can sign in with GitHub or Google. The session survives a refresh, the Account name is visible, and signing out returns to the anonymous app. Framing, the Visual Grid, the Adjustment Modal, and Batch Export keep working with no Account and no network.

This ticket is also where the human-only setup happens: creating the Supabase project, registering the GitHub and Google sign-in applications, and storing the two public settings.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] A Supabase project exists with GitHub and Google sign-in configured, and the callback returns to the app.
- [x] The app reads its two public settings from build-time environment values, and no service role key appears anywhere in the browser bundle.
- [ ] The production build is reachable at a public address, and the same build runs locally.
- [ ] Signing in with GitHub or Google completes and shows the Account name.
- [ ] A page refresh keeps the Organizer signed in, and the session refreshes without a reload.
- [ ] Signing out returns to the anonymous state.
- [x] The hosted capability sits behind one stored interface with an in-memory fake, and the fake is the default in tests.
- [x] No test reaches the network.
- [ ] The setup steps a human must click are written down and reproducible.
- [x] Unit tests, typecheck, and production build pass.

## Comments

2026-12-14: Human-only setup recorded. `scripts/setup-hosted-sharing.sh` walks seven stages (Supabase project, the two API keys, the Vercel project, the GitHub OAuth application, the Auth provider and URL allow-list, the host build values, the spend cap) and writes the captured values to `.env`; `.env.example` lists the names. It is idempotent, keeps the secret key out of the host variables, and prints the CLI steps it leaves to the implementer. Two decisions were taken to make it runnable: Vercel is the static host for now, with Cloudflare Pages as the intended later move, and one Supabase project serves both local and deployed use. No acceptance box is checked yet: the app code, the public address, and the sign-in flow are still to build.

2026-12-14: Added Google sign-in beside GitHub. Both providers go through the same Supabase callback and produce the same Account, and the app shows the provider's display name. The spec, glossary, and ADR-0003 now say GitHub or Google. The setup script was removed in favour of doing the setup by hand in the browser; the setup-steps box stays unchecked until those steps are written down.

2026-12-14: App code landed in 37b8d4f. The app has the `HostedBatchStore` seam with a Supabase adapter taking its client as a parameter, an in-memory fake used by every test, the two build-time public settings, and Account controls for GitHub and Google that show the Account name and sign out. A sentinel build confirmed the secret key is absent from `dist` while the publishable key is inlined. Tests, typecheck, build, and guards pass. Still open: Google Cloud credentials and the Supabase Google provider, a local `.env`, redeploying so the public build carries this code, and the live sign-in checks for both providers, refresh, and sign out.
