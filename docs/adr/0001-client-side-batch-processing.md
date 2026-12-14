# 100% Client-Side In-Browser Batch Processing

To frame hundreds of high-resolution event photographs without incurring cloud storage, server hosting costs, or slow multi-gigabyte upload times, Framerly performs all image decoding, subject detection, compositing, and ZIP packaging entirely client-side in the browser using Web Workers, HTML5 Canvas, and client-side ZIP generation.

**Status:** amended by ADR-0003 for optional Hosted Sharing. Decoding, Subject Detection, compositing, and ZIP packaging remain client-side; only web-sized Display Copies are uploaded.
