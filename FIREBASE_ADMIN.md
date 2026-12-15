# Firebase admin setup

The `/admin` page uses Firebase Email/Password Authentication. It displays only import-attempt timestamps and whether the entered phrase had 12 or 24 words. The phrase itself is never written to Firestore.

## Configure Firebase

1. The local `.env.local` uses the web app configuration supplied for project `mkora-e7019`. Keep this file out of source control; `.gitignore` already excludes it.
2. Run `npm run dev`. This integration uses Firebase Auth and Firestore HTTPS APIs directly and does not require an extra SDK package.
3. In Firebase Console, enable **Authentication → Sign-in method → Email/Password** and create the admin account.
4. Assign that account the custom claim `{ admin: true }` from a trusted Admin SDK environment. Never put a Firebase service account key or Admin SDK code in this Vite app.
5. Deploy [firestore.rules](./firestore.rules) to the project's Firestore database.

The rules permit unauthenticated clients to create only documents containing `wordCount` (12 or 24) and `createdAt`; only accounts with the `admin` custom claim can read them. Updates and deletes are denied. No document field accepts a phrase. Firebase Auth tokens stay in memory and are not persisted by this app.

For local development without Firebase configuration, copy `.env.example` to `.env.local` and fill it with the Firebase web app values. Firebase web config is used by the browser SDK; it is not an admin credential.
