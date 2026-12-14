# 02: Create a Hosted Batch and List It

**What to build:** A signed-in Organizer can publish the metadata of a Batch they have just framed and find it again later. Publishing writes a Hosted Batch with its name, its Frame label, and the end of its Retention Window. My Batches lists only the Organizer's own Hosted Batches, newest first, with upload date and days remaining. A second Account sees none of them, even if it asks for everything.

A Hosted Batch created here has no Display Copies yet, so sharing it is not yet possible and the interface says so.

**Blocked by:** 01: Deployed Shell with GitHub and Google Sign-In

**Status:** ready-for-agent

- [ ] Publishing a Batch stores its owner, name, Frame label, creation time, and a deletion deadline exactly ten days after creation.
- [ ] My Batches lists only the signed-in Organizer's Hosted Batches, newest first.
- [ ] A second Account never sees the first Account's rows, even when requesting all rows rather than filtering.
- [ ] An unsigned-in visitor cannot create or list Hosted Batches.
- [ ] My Batches shows each Hosted Batch's upload date and days remaining.
- [ ] Sharing a Hosted Batch with no Display Copies is blocked with a message explaining that it is not complete yet.
- [ ] Tests drive the flow through the in-memory store, and the adapter's mapping is covered by a stubbed client.
- [ ] Unit tests, typecheck, and production build pass.
