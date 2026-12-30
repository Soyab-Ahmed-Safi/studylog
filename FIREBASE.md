# Direct Google sign-in for GitHub Pages

Guest mode works before setup. Google sign-in requires an owner-controlled Firebase project. The public web configuration identifies that project. A service account or private key is never needed in this repository.

1. Open [Firebase Console](https://console.firebase.google.com/), create a project and register a Web app called Studylog. Firebase Hosting is optional because GitHub Pages serves the site.
2. Under Authentication, enable the Google provider. Set a support email you control. Add soyab-ahmed-safi.github.io under Authentication settings, Authorized domains. Use only the host. Add localhost only if needed for local testing.
3. Create the default Cloud Firestore database in production mode and select a suitable region. Use a dedicated project. Paste firestore.rules into Firestore → Rules and publish. Alternatively, with the Firebase CLI authenticated to the correct new project, run `firebase deploy --only firestore:rules --project YOUR_PROJECT_ID` at the repo root. The supplied rules restrict each Google account to its own progress document, deny listing, and enforce revision increments. Do not use open test rules.
4. From Project settings → General → Your apps, copy the public firebaseConfig object. Replace null in docs/config.js with that object and keep the variable name firebaseConfig. Include the project's apiKey, authDomain, projectId and appId. Do not paste a service account, private key, OAuth secret, password or access token. Review Google Cloud API restrictions for the actual hosting domain.
5. Commit docs/config.js and wait for the Pages deployment. Click Sign in and then Sign in with Google. The app loads the Firebase SDK from Google's CDN only on configured copies. Browser popup permissions may be needed.
6. Test a guest session, refresh and confirm the timer survives. Sign into a test account, copy guest progress only if intended, wait for Synced and verify on a second device. Sign out and check a different account cannot see that record. In Firestore Rules Playground, check that an unauthenticated request, a different UID and a collection list are denied. Check own reads and writes with the Google provider. Review usage and quotas before sharing widely.

## Record and privacy model
Each Google user owns progress/{uid}. The record contains a numeric revision and serialized progress (notes, plan dates, skill ratings, job entries and timer history). Project administrators can access the database. The app does not request Google Drive access. Publish a privacy notice with an owner contact and a deletion process before collecting other people's data. To honor deletion requests, verify account ownership and remove both the progress document and the Authentication entry. Guest records remain on their respective devices.

[Google authentication](https://firebase.google.com/docs/auth/web/google-signin) · [Firestore access conditions](https://firebase.google.com/docs/firestore/security/rules-conditions) · [Pages publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Production security

Studylog uses a public, domain-bound reCAPTCHA Enterprise site key. Register your own web app and score-based key for a fork. Set appCheckSiteKey in docs/config.js and adapt the origin allowlist in docs/app/index.html. Never include a reCAPTCHA secret or an App Check debug token. Keep enforcement off for a new rollout until signed-in traffic is verified in the [App Check dashboard](https://console.firebase.google.com/project/studylog-cybersecurity/appcheck/products). Confirm a fresh sign-in, first save and reload before enforcing Firestore. Check Authentication separately. If a release locks out valid clients, disable enforcement for the affected service while investigating.

### Administrator setup for the dedicated Studylog project

Run from a trusted checkout with Python 3 and an authenticated Google Cloud CLI. Confirm the public browser key serves only Studylog. Enable the API Keys and Monitoring APIs in the project if needed. Review current restrictions before applying changes. The tool never enables billing or changes IAM.

```sh
python3 -B admin/test_security.py
python3 admin/security.py
python3 admin/security.py --apply
```

Enter the project operator's email when prompted. The first setup run previews changes. The apply run creates missing Monitoring policies and limits the browser key to the Pages and Firebase auth hosts and the API services listed in admin/security.py. Each operation can succeed independently. Review the output and verify the channel, policies and key restrictions in Cloud Console. The script stops on incompatible existing key restrictions. Inspect existing policies with matching names manually. Test sign-in, token refresh and cloud saves after the change.

Email thresholds use 40,000 reads, 16,000 writes and 16,000 deletes over rolling 24-hour windows. They approximate 80% of free daily usage. Metrics can lag and differ from billed operations. The actual quota resets around midnight Pacific. These alerts do not cap usage or guarantee delivery. Check the provider's own assessment quota separately.

Run `node check.cjs` and `node security-check.cjs` before deployment. These tests use local fixtures and do not establish production enforcement or alert delivery.
