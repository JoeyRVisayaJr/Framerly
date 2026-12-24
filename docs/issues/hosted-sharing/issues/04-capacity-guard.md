# 04: Capacity Guard

**What to build:** The app refuses an upload before it starts when the Batch cannot fit, instead of failing halfway through. An Organizer sees how much space they have used, and a refusal names what the Batch needs, what is left, and what to do about it.

Limits are 150 Display Copies per Hosted Batch and 800 MB of Display Copies per Account, leaving headroom under the free tier.

**Blocked by:** 03: Upload Display Copies

**Status:** ready-for-agent

- [ ] Before any upload begins, the app sums the Account's stored bytes, estimates the Batch, and refuses when the result would exceed the Account cap.
- [ ] A Batch with more than 150 Display Copies is refused before upload.
- [ ] A refusal names the estimate, the remaining space, and the remedy: delete an old Hosted Batch or wait for one to expire.
- [ ] A refusal leaves no partial rows, partial objects, or partial progress behind.
- [ ] My Batches shows storage used against the cap.
- [ ] The boundary behaviour is tested: exactly at the cap, one unit over, 150 copies, and 151 copies.
- [ ] Upload remains possible when the Batch fits, with the guard making no network calls beyond the usage sum.
- [ ] Unit tests, typecheck, and production build pass.
