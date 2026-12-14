# Hosted Sharing on Supabase

To let an Organizer hand Framed Pictures to a Viewer on any device, Framerly adds an optional hosted tier. Supabase supplies Accounts through GitHub or Google OAuth, Postgres for Batch metadata, and private file storage, while framing, Auto-Centering, the Adjustment Modal, and Batch Export stay client-side. Only web-sized Display Copies are uploaded, never full-resolution files, and a 10-day Retention Window deletes them, files before rows. The web application remains a static site; one Edge Function is the entire server surface.

**Status:** accepted. Amends ADR-0001: client-side processing still governs framing, Subject Detection, compositing, and ZIP packaging, but the "no server at all" constraint no longer holds.

**Consequences**

- The privacy promise narrows from "nothing ever leaves your computer" to "your originals never leave your computer".
- Running the project now requires a Supabase project and OAuth applications for each sign-in provider.
- The Edge Function carries the service role key, and it is the only place that key may exist.
- Free-tier limits on storage, egress, and inactivity become product constraints, not just infrastructure trivia.
