# Progress dashboard
Use the latest origin/main as the base. Keep this project's current HTML structure, app.js and style.css when changing progress, photos, weather or notes. Merge approved data and images only. Retain the same site IDs, published photos and local unpublished notes. Do not publish source records, drafts or test fixtures.

Run node scripts/check-gallery.mjs docs with the last deployed data.js as the optional second path before pushing. A failed check keeps the previous website live. Repair the candidate from the last successful deployment before retrying. Never force push or bypass the checks to publish an older template.

For intentional interface upgrades, verify mobile, desktop, both languages, site filters, selected day and long galleries first. Only after review, run node scripts/check-gallery.mjs docs --record-reviewed-layout and inspect the baseline diff. Keep the workflow and the baseline outside docs. Confirm the Checked dashboard deployment and live files after every publication.
