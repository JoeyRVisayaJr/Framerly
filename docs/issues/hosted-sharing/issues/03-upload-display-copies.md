# 03: Upload Display Copies

**What to build:** Publishing a Batch uploads web-sized Display Copies to a private cloud folder, with visible progress and retry for anything that fails. The full-resolution Framed Pictures never leave the laptop, and the Display Copies carry no metadata. A Hosted Batch stays unshareable until every Display Copy is stored, so a Viewer can never open a half-filled Batch.

**Blocked by:** 02: Create a Hosted Batch and List It

**Status:** ready-for-agent

- [ ] Display Copies render in the browser at a longest edge of 1280 px as JPEG at quality 0.8, targeting at most 300 KB each.
- [ ] A file above the target steps quality down once, then is refused with a visible message naming the file.
- [ ] Metadata is absent from every Display Copy, while Batch Export continues to preserve it.
- [ ] Uploading shows per-file progress and an overall total.
- [ ] A failed file can be retried without duplicating its row or its stored object.
- [ ] One failure does not abandon the rest of the Batch.
- [ ] The storage bucket is private: a signed-in Organizer can write and read only under their own Account's folder, and an anonymous client can read nothing.
- [ ] A Hosted Batch reports itself incomplete until every Display Copy is stored, and sharing stays disabled until then.
- [ ] Display Copy order is stored and preserved.
- [ ] Tests drive the flow through the in-memory store, and the adapter's upload mapping is covered by a stubbed client.
- [ ] Unit tests, typecheck, and production build pass.
