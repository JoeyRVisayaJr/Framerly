# 05: Share Link and Shared Batch

**What to build:** An Organizer can create a Share Link for a complete Hosted Batch, copy it, revoke it, and choose whether it lasts 1, 3, or 7 days, defaulting to 3. A Viewer opens the link on any device without an Account, sees the Display Copies in a grid, opens one larger, and downloads it under its original filename.

The bucket stays private. A single cloud function checks the token, refuses unknown, expired, revoked, deleted, and incomplete cases distinctly, and returns short-lived addresses valid for about an hour. This ticket also carries the written manual checklist for the access rules, since those cannot run in CI.

**Blocked by:** 03: Upload Display Copies

**Status:** ready-for-agent

- [ ] Creating a Share Link stores a token of 32 random URL-safe bytes under a unique constraint, never derived from Batch or Account data.
- [ ] The link lifetime is 1, 3, or 7 days, with 3 days as the default.
- [ ] A Share Link opens with no Account and shows the Shared Batch grid of Display Copies.
- [ ] Each Display Copy can be opened larger and downloaded under its original filename.
- [ ] The Shared Batch renders on a phone-sized viewport without horizontal scrolling.
- [ ] File addresses handed to the Viewer expire in about an hour, and no permanent public address exists for any stored object.
- [ ] Revoking a Share Link takes effect immediately, and reopening the link reports that it was revoked.
- [ ] Unknown token, expired link, revoked link, deleted Hosted Batch, and incomplete Hosted Batch each produce a distinct message.
- [ ] The function refuses a token whose Retention Window has passed, even before cleanup runs.
- [ ] A written checklist exists and has been executed: one Account cannot read another's rows; an anonymous client cannot read the bucket; expired and revoked tokens are refused; a deleted Hosted Batch's objects are gone.
- [ ] The service role key exists only in the function's environment and never in the browser bundle.
- [ ] Unit tests, typecheck, and production build pass.
