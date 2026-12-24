# 06: Download Budget Guard

**What to build:** Handing out Display Copies is metered, so a Share Link passed around a group chat cannot silently burn the month's outbound allowance. Once the month's budget is spent, Viewers get a clear resting message instead of files, and the Organizer can see how much has been served.

**Blocked by:** 05: Share Link and Shared Batch

**Status:** ready-for-agent

- [ ] The share function adds the bytes it hands out to the Share Link's served total.
- [ ] The month's total served is compared against a budget configured in one place.
- [ ] Below the budget, nothing changes for the Viewer.
- [ ] At or above the budget, downloads return a resting message that explains when access resumes, rather than an error or a broken page.
- [ ] My Batches shows the month's served total.
- [ ] The guard never prevents creating or revoking a Share Link, or deleting a Hosted Batch.
- [ ] The behaviour is tested at, just below, and just above the budget.
- [ ] Unit tests, typecheck, and production build pass.
