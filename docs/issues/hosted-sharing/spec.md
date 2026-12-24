# Hosted Sharing Specification

**Status:** ready-for-agent

## Problem Statement

Framerly finishes its work on the Organizer's own computer. Delivering the result means sending the Batch Export ZIP: the recipient needs the whole archive on a computer, and every correction means sending a fresh file. Organizers, clients, and attendees increasingly want to open a link on a phone and take the Framed Pictures they care about. Because nothing ever leaves the laptop, sharing a Batch today means manually transferring gigabytes of files, and a social media manager on a phone has no way in at all.

## Solution

Add an optional hosted tier beside the existing tool, never inside its critical path. Framing, Auto-Centering, the Adjustment Modal, the Visual Grid, and Batch Export stay exactly as they are and continue to need no Account. When the Organizer wants to share, they sign in with GitHub or Google and Framerly uploads web-sized Display Copies of the Framed Pictures to a private cloud folder, while the full-resolution originals stay on the laptop. The Organizer receives a Share Link, 3 days by default, which any Viewer can open on any device without an Account. A Hosted Batch and its Display Copies are deleted after a 10-day Retention Window, files first and rows second. Supabase provides Accounts, the database, and file storage, and the whole thing is designed to stay inside its free tier.

## User Stories

1. As an Organizer, I want to frame a Batch without creating an Account, so that nothing stands between me and the work.
2. As an Organizer, I want to be asked to sign in only when I choose to share, so that the tool never interrupts framing.
3. As an Organizer, I want to sign in with GitHub or Google, so that I never have to manage another password.
4. As an Organizer, I want to publish a Batch to a Share Link, so that I can hand the result to someone without sending a ZIP.
5. As an Organizer, I want publishing to upload web-sized Display Copies rather than full-resolution files, so that uploads stay quick and my originals stay private.
6. As an Organizer, I want to see progress while Display Copies upload, so that I know it is working and can estimate the wait.
7. As an Organizer, I want a Share Link I can copy with one click, so that I can paste it into a message.
8. As an Organizer, I want to choose a Share Link lifetime of 1, 3, or 7 days with 3 as the default, so that a forwarded link dies sooner than the Hosted Batch.
9. As an Organizer, I want to revoke a Share Link immediately, so that I can cut access the moment I regret sending it.
10. As an Organizer, I want to see every Hosted Batch I own with its upload date, days remaining, and link status, so that I know what is out there.
11. As an Organizer, I want to delete a Hosted Batch before its Retention Window ends, so that I stay in control of my own storage.
12. As an Organizer, I want to be told before uploading when a Batch will not fit in my remaining space, so that I am not surprised halfway through.
13. As an Organizer, I want to see how much of my storage is used, so that I can judge when to prune.
14. As an Organizer, I want to see which Display Copies failed to upload and retry them, so that one bad file does not force a redo of the whole Batch.
15. As an Organizer, I want a partial upload to stay unshared until it is complete, so that a Viewer never opens a half-filled Batch.
16. As an Organizer, I want to keep framing and running Batch Export with no internet connection, so that the venue's bad Wi-Fi never stops the work.
17. As an Organizer, I want a clear warning that Display Copies are lower resolution than the Batch Export, so that I do not mistake a Share Link for my archive.
18. As a Viewer, I want to open a Share Link without an Account, so that nothing stands between me and the Pictures.
19. As a Viewer, I want a grid of Display Copies that loads quickly on a phone, so that I can find what I want without waiting.
20. As a Viewer, I want to tap a Display Copy to see it larger, so that I can judge it before downloading.
21. As a Viewer, I want to download a Display Copy under its original filename, so that it keeps the same name as the source Picture.
22. As a Viewer, I want a clear message when a link has expired, been revoked, or its Hosted Batch deleted, so that I know the difference between a mistake and an ending.
23. As a Viewer, I want to see when the Share Link stops working, so that I know whether to save the Pictures now.
24. As an Organizer, I want no permanent public address for any uploaded file, so that a copied file address stops working within the hour.
25. As an Organizer, I want nobody but me to read my Hosted Batches, so that a leaked project key cannot expose them.
26. As an Organizer, I want expired Hosted Batches removed automatically, so that I do not have to remember to prune.
27. As the person running the project, I want a hard per-Batch and per-Account cap, so that one careless Batch cannot consume the free tier.
28. As the person running the project, I want a download budget guard, so that a link passed around a group chat cannot silently burn the month's outbound allowance.
29. As the person running the project, I want the web application to remain a static site, so that there is no server of my own to run or keep awake.
30. As the person running the project, I want every hosted capability behind one plug-in point, so that I can replace Supabase later without rewriting the app.

## Implementation Decisions

### Additive scope

- The hosted tier is optional and sits beside the existing workflow. The in-memory Batch, Visual Grid, Adjustment Modal, and Batch Export are untouched and work with no Account and no network.
- An Account is required only to publish a Hosted Batch, manage existing ones, or create and revoke Share Links.
- A Hosted Batch is a convenience copy, never the archive. The Batch Export ZIP remains the only full-resolution deliverable.

### Platform

- Supabase provides three services: Auth, Postgres, and Storage.
- Auth uses GitHub and Google OAuth. No email sending, no passwords, no sign-up form of our own.
- The Account name shown in the app comes from the provider's profile: `full_name` or `name`, then `user_name` for GitHub, then the email address, then `Organizer`.
- The web application stays a static build. One Edge Function is the only server-side code.
- The static host is Vercel, serving at the root of a `vercel.app` origin. A later move to Cloudflare Pages is confined to one routing file: Vercel reads `vercel.json` rewrites, while Cloudflare and Netlify read `_redirects`. Nothing else in the app may depend on the host. One exception: the canonical and share-preview tags in `index.html` need the absolute public address, so update them when the address changes.
- Configuration is two public values (project address, public key) supplied at build time. The service role key exists only in the Edge Function's environment and never in the browser bundle.
- Supabase now issues publishable keys (`sb_publishable_...`) and secret keys (`sb_secret_...`). The "public key" and "service role key" above mean those, with the legacy `anon` and `service_role` JWT keys accepted as equivalents.

### Data model

Three application tables, plus Supabase's own accounts table.

- `batches`: `id`, `owner_id`, `name`, `frame_name`, `created_at`, `delete_after`.
- `display_copies`: `id`, `batch_id`, `filename`, `storage_path`, `width`, `height`, `bytes`, `position`.
- `shares`: `id`, `batch_id`, `token`, `created_at`, `expires_at`, `revoked_at`, `bytes_served`.

There is no hosted Frame table. The Frame Preset Library stays local, and Display Copies are already composited Framed Pictures, so the hosted side never needs the Frame graphic. `frame_name` records the label for display only.

`delete_after` is written at creation as `created_at + 10 days`. `expires_at` defaults to `created_at + 3 days` and accepts 1, 3, or 7.

### Access rules

- Row-level security applies to every table: a row is readable and writable only by the Account whose `owner_id` it carries. `shares` is reachable only through its owning `batch`.
- The public key in the browser is expected to be public. The rules, not the key, are the boundary. This assumption is written into the spec so nobody later treats the key as a secret or the rules as optional.
- Storage bucket `display-copies` is private. Object paths are `<owner_id>/<batch_id>/<filename>` so that the first folder must equal `auth.uid()` for any read or write made with the public key.
- No anonymous storage access exists. A Viewer never touches the bucket directly.

### Share Link resolution

- One Edge Function resolves a Share Link. It alone uses the service role.
- It refuses when the token is unknown, the share is revoked, `expires_at` has passed, `delete_after` has passed, or the batch is incomplete.
- It returns the Batch name, the link's expiry, and a list of Display Copies with short-lived signed addresses valid for about one hour.
- It adds the handed-out byte count to `shares.bytes_served` so egress can be estimated without reading platform billing data.
- It refuses new downloads once the monthly download budget is exhausted, returning a resting message rather than an error.
- Tokens are 32 random bytes in URL-safe base64 with a unique index. They are not derived from anything guessable.

### Display Copies

- Rendered in the browser by the existing rendering pipeline at a longest edge of 1280 px, JPEG, quality 0.8, targeting at most 300 KB each. If a file still exceeds the target, quality steps down once, then the file is refused with a visible message.
- Metadata is stripped from Display Copies. The Batch Export path keeps EXIF; the hosted path does not.
- At most 150 Display Copies per Hosted Batch.
- Display Copies preserve the Batch Export ordering through `position`.

### Capacity

- At most 800 MB of Display Copies per Account, leaving headroom under the 1 GB free allowance.
- Before uploading, the app sums stored bytes for the Account, estimates the new Batch, and refuses with a plain message naming the shortfall and the way out (delete an old Batch or wait for one to expire).
- My Batches shows storage used against the cap.
- The platform limits (1 GB storage, 50 MB per file) remain the backstop under the app's own checks.

### Deletion and expiry

- A daily scheduled job runs the cleanup function through the database scheduler and the service role.
- Cleanup is two-phase and ordered: list and delete storage objects under the Batch prefix, then delete the rows.
- The same cleanup runs lazily when a Share Link resolves, so a Batch that should be gone is never served between scheduled runs.
- Revoking a Share Link sets `revoked_at`; it does not delete Display Copies.
- Deleting a Hosted Batch early runs the same file-then-row sequence.

### Upload behaviour

- Creating a Hosted Batch writes the Batch row first, then uploads Display Copies.
- A Batch whose upload is incomplete cannot be shared. The share action stays disabled until every Display Copy is stored.
- A failed upload is retryable per file, and retrying does not duplicate existing rows or objects.
- Abandoning an incomplete Batch is allowed; cleanup treats it like any expired Batch.

### Failure messages

- Expired link, revoked link, deleted Batch, and incomplete Batch are reported distinctly, because the Viewer's next action differs for each.
- Capacity refusal names the estimate, the remaining space, and the remedy.

## Testing Decisions

### What makes a good test

Tests assert externally visible behaviour: what an Organizer or Viewer sees and can do. They never assert internal state, private helpers, or Supabase call ordering beyond what a contract requires. Time is injected, never read from the wall clock. No test touches the network.

### Seam 1: Hosted Batch Store

The one new seam. A `HostedBatchStore` interface covers account state, listing, creating and deleting Batches, uploading Display Copies, and creating, resolving, and revoking Share Links.

Two adapters: a Supabase implementation and an in-memory fake. Every test uses the fake. The Supabase adapter takes its client as a parameter, so a stub client can assert the calls it makes, which covers mapping logic without a live project.

This mirrors the existing Frame Preset store, which already pairs an IndexedDB adapter with an in-memory fallback and is injected into its hook with a default.

### Seam 2: Retention policy

A pure module owns the Retention Window and Share Link lifetimes: the deadline for a Batch, whether a Batch or Link is expired at a given moment, and the allowed link lifetimes. Unit-tested with explicit timestamps. No clock, no browser, no network.

### Highest seam: App-level integration

The publish flow, My Batches, capacity refusal, and Viewer messaging are driven through App-level tests with the in-memory store, asserting what the Organizer and Viewer see.

Prior art: `useFrameManager.test.ts`, `App.test.tsx`, and the storage tests that exercise an adapter through its interface.

### The Supabase adapter and its rules

Row-level rules and the Edge Function cannot be unit-tested without a live project. They get a written manual checklist in the Share Link ticket, covering: Account A cannot read Account B's rows; an unauthenticated client cannot read the bucket; an expired or revoked token is refused; a deleted Batch's files no longer exist.

## Out of Scope

- Real-time collaboration between Organizers.
- Accounts for Viewers.
- Face grouping or any "find my Pictures" feature, which would introduce biometric processing.
- Comments, reactions, or any write from a Viewer.
- Billing, plans, invoices, or paid tiers.
- Admin tooling, audit logs, moderation, or abuse reporting.
- Saving the local Batch in the browser across a refresh. Considered and dropped for this spec; the local Batch stays in memory.
- Server-side rendering, compositing, thumbnailing, or any pixel work on the server.
- Hosting full-resolution Framed Pictures.
- Multi-frame Batches, video, or animated Frames.
- Custom domains, public email sign-up, or password authentication.
- Native mobile applications.

## Further Notes

### Free tier reality

Checked against Supabase's documentation on 2026-12-14: 500 MB database, 1 GB file storage, 5 GB egress (plus 5 GB cached), 50 MB maximum file size, 50,000 monthly active users, two active free projects, and a spend cap that prevents charges on the free plan. Free projects pause after 7 days without activity and resume within a year. The database starts around 40 to 60 MB used by default extensions.

At 1280 px and about 250 KB per Display Copy, a 150-Picture Batch is roughly 37 MB: about 21 live Batches inside the 800 MB cap, and roughly 135 complete Shared Batch views inside the monthly outbound allowance.

### Learning goals

This feature is the learning vehicle for five skills, one per ticket: OAuth and sessions; schema design and row-level security; object storage and private buckets; unguessable links and signed addresses; scheduled jobs and ordered deletion. The spec deliberately prefers the smallest implementation that still teaches each one.

### Vocabulary and guards

UI strings and code use the glossary terms. The repo's guard script bans the glossary's avoid-words across `src/` and `e2e/`, so the public page is a Shared Batch and the uploaded file is a Display Copy.

### Decisions recorded elsewhere

ADR-0003 records the hosted tier and amends ADR-0001: client-side processing remains the rule for framing, detection, and ZIP packaging, and no longer means "no server at all". The vocabulary additions live in `docs/GLOSSARY.md`.
