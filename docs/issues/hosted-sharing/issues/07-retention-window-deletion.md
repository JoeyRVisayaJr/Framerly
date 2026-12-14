# 07: Retention Window Deletion

**What to build:** Hosted Batches delete themselves when their Retention Window ends, without anyone remembering to do it. A nightly job removes the stored objects and then the rows, and a check during link resolution stops an expired Batch being served in the hours between runs. An Organizer can also delete a Hosted Batch immediately, and abandoned incomplete Batches are cleaned up by the same rule.

**Blocked by:** 05: Share Link and Shared Batch

**Status:** ready-for-agent

- [ ] A daily scheduled job finds Hosted Batches past their deletion deadline.
- [ ] Cleanup deletes stored objects before rows, and never the reverse.
- [ ] A failure between the two phases leaves a row pointing at missing objects, never an object with no row.
- [ ] The next run retries whatever the previous run left behind.
- [ ] Resolving a Share Link for a Batch past its deadline refuses it even if the job has not run.
- [ ] Delete Now on a Hosted Batch performs the same object-then-row sequence.
- [ ] Incomplete, abandoned Hosted Batches are removed by the same rule.
- [ ] Revoking a Share Link does not delete Display Copies.
- [ ] Tests use an injected clock and the in-memory store to cover before, at, and after the deadline.
- [ ] A written manual check confirms that a deleted Hosted Batch has no objects left in the bucket.
- [ ] Unit tests, typecheck, and production build pass.
