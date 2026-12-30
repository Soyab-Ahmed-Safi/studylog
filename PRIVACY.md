# Studylog privacy and storage

Guest mode saves the tracker in the current browser profile. People who share the same browser profile may see guest entries. Clearing site data removes that browser's copy. Back up your progress before clearing it.

Signing in is optional. Google sign-in uses Firebase Authentication. It provides the app with an account identifier and basic profile details. The tracker saves your plan, dates, timer entries, skill ratings, notes and job application details to a Cloud Firestore record for that account. Rules restrict access from the app to the owner of that record. The project administrator can administer these records. Studylog does not request Google Drive access. Avoid adding passwords, private reports or sensitive personal details.

If you copy guest progress into an account, that replaces the existing account progress. The guest copy remains on this device. Use Settings to download an export. Sign out after use on shared devices. Keep exported files private.

Use the support contact shown by Google during sign-in for help or to request removal of your account and progress. Do not post account details in public issues. Removing site data does not delete your cloud data.

GitHub Pages serves the site. Firebase handles sign-in and cloud storage. No optional Google Analytics tracking is enabled. External learning resources have their own privacy practices.

Studylog uses Firebase App Check with Google reCAPTCHA Enterprise to help identify automated traffic. Google may process device and browser signals when the tracker opens, including in guest mode. Guest study records stay on your device unless you explicitly copy them to an account. See Google's [Privacy Policy](https://policies.google.com/privacy) and [Terms of Service](https://policies.google.com/terms).
