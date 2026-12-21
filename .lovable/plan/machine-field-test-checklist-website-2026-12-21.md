# Machine field-test checklist website

## Goal
Create a professional, distinctive web checklist for recording machine-control field tests. Use the uploaded field-test sheet as the complete initial checklist: keep its safety wording and technical expectations faithful, and do not invent the later stages it references.

## Plan
1. Scaffold a web app and shape it as a clear field-work dashboard, with an industrial visual style: deep graphite/navy surfaces, restrained safety amber and red, legible typography, and prominent status/progress indicators.
2. Turn the sheet into an ordered checklist: session details (program version, date, tester, second person), the full safety guidance, all six “Before you start” checks, then Stage 0A input checks. Preserve the source’s labels, addresses, terminal details, expected readings, station groupings, and notes fields.
3. Make the workflow easy to use during testing: show completion counts, allow each supplied check to be marked OK and annotated, and clearly distinguish safety guidance from checks. Keep the sequence explicit and make incomplete checks visible.
4. Save checklist progress locally in the same browser/device so refreshes do not lose it. Include a way to clear the saved checklist when beginning a fresh test session; do not add accounts, cloud storage, or a database.
5. Check the finished website at the supplied mobile viewport and verify that checklist completion and notes remain after a refresh.

## Technical details
- Use browser local storage rather than literal cookies: it is appropriate for the checklist’s larger progress-and-notes record, stays on the user’s device, and avoids sending test records to a server. It will not synchronize across browsers/devices and can be removed when browser data is cleared.
- Keep test cases hard-coded from the uploaded sheet. Stage 0B, Stage 1, and Stage 2 are mentioned by the source but are not included; leave them out until their sheets are provided.
- No database or user sign-in is needed.
