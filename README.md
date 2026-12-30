# Studylog

[Open Studylog](https://soyab-ahmed-safi.github.io/studylog/app/) · [Privacy and storage](PRIVACY.md)
A cybersecurity learning tracker with a 90-day and a 24-week plan, session timer, skill ratings, weekly reports, interview practice and an application log.

## Publish your own copy on GitHub Pages

Set docs/config.js to `const firebaseConfig = null;` before deploying a fork. Configure your own Firebase project if you want Google sign-in.
1. Put the files in this folder at the root of the studylog repository. Keep the docs directory intact. Never upload personal backups or private reports.
2. In repository Settings, open Pages. Choose Deploy from a branch, main and /docs. Save.
3. Use the Pages URL shown by GitHub. For Soyab-Ahmed-Safi/studylog the default address is https://soyab-ahmed-safi.github.io/studylog/app/ .
4. Edit lessons in the DATA object of docs/app.js. Keep existing item order and IDs stable because progress refers to row numbers. Avoid changing the guest storage key. Push the edits to main. After the Pages deployment, open or refresh the same URL to load the update. Local edits and edits to personal progress do not publish code.

## Optional Google sign-in
See [Firebase setup](FIREBASE.md). Visitors can start without an account. When Firebase is unavailable, guest progress stays local. The Firebase web configuration contains a public project identifier. Keep service accounts, private keys and other privileged credentials out of this repository.

## Data
Guest mode uses localStorage in the current browser. Browser clearing, a new domain or a private window can erase or isolate that data. The guest workspace is visible to others using the same browser profile. Claim a guest copy only on a device you trust. Sign-in opens an account workspace and never silently transfers the guest record. Use Account & sync to explicitly copy a guest record into the signed-in account. This replaces both account plans. Export a backup first. A second person on the same browser can still see the guest workspace after sign-out.

Account mode uses one document for both plans. Keep notes short. Sign out on shared devices, wait for Synced before switching devices and use Settings to export a JSON backup before resolving a conflict. CSV exports cover only the current daily plan. Avoid including passwords, real security reports or sensitive personal records.

## Development
Run `python3 -m http.server 8080 --directory docs` and visit http://localhost:8080 . No build step is required. Run `node check.cjs` to check default content, guest storage and timer behavior. Use the Firebase Emulator Suite or two separate test accounts to verify the deployed access rules before enabling public Google sign-in. Inter is distributed with its license in docs/OFL.txt.

## Navigation and focus

Select the Studylog logo or name to go home. On the dashboard it scrolls back to the top. On smaller screens, tap the arrow beside Studylog or press and hold the logo to open the menu. Swipe left, tap outside or press Escape to close it. With the logo focused, press Enter to go home or the down arrow to browse the menu.

Choose **Light**, **Dark** or **System** below Search in the sidebar or in Settings → Appearance. On mobile, open More to see the sidebar. System is the default and follows device changes automatically. This preference stays in the current browser and applies to both guest and signed-in sessions.

Press Ctrl+K or ⌘K to search pages and lessons. Use the arrow keys and Enter to open a result. On phones, tap the magnifier for search or More for the full menu. Use the expand icon on the study timer to enter focus mode. Closing focus mode leaves the timer running. Finish records the session and opens the lesson editor. Tap an activity chart point or streak dot to edit that day.

## Interface checks

Run `node check.cjs` and `node security-check.cjs`. With Playwright and Chromium installed, run `node ui-check.cjs` from the repository root for the guest interaction and viewport tests. Set CHROMIUM_PATH to use an existing Chromium executable. The browser test runs with local fixtures and never signs in.
