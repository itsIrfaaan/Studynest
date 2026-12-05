# 📚 StudyNest — Study Planner SPA

A React single page application where students sign up, log in and plan their study tasks.
Built with **React + Vite + Tailwind CSS + Firebase Authentication + Cloud Firestore**.

## Features

- **Firebase Authentication**
  - Email/password sign up (saves the user's name with `updateProfile`)
  - Email/password log in
  - Google sign-in (popup)
  - Forgot password (reset email)
  - Log out
  - Auth state kept in a React Context (`onAuthStateChanged`)
- **Private routes** — Dashboard and Profile redirect to Login when signed out,
  and send you back to the page you wanted after logging in
- **Controlled forms** — every input's value lives in React state
- **Form validation**
  - Register: name length, email format, strong password (6+ chars, upper, lower, number),
    confirm password match, accept terms
  - Login: required fields + email format
  - Add task: title, subject, due date (not in the past), hours (0–24)
  - Profile: name, photo URL format
  - Friendly messages for Firebase error codes
- **Dashboard** — add / complete / delete tasks, search, filter by subject and status,
  progress bar and stats. Tasks are saved in Cloud Firestore under each user's Firebase UID and update live across signed-in devices.

## Tech

React 19 · Vite · Tailwind CSS v4 · React Router · Firebase Auth · Cloud Firestore

## Run it locally

```bash
npm install
```

Create your environment file:

- **Windows PowerShell:** `Copy-Item .env.example .env`
- **macOS / Linux:** `cp .env.example .env`

Open `.env` in the project root and fill in all six values from your Firebase Web App config. Do not include quotes around the values. Then start Vite:

```bash
npm run dev
```

If you change `.env` while Vite is running, stop the server (`Ctrl + C`) and run `npm run dev` again.

### Firebase setup

1. Create a project at <https://console.firebase.google.com>
2. Add a **Web app** and copy its config values into `.env`
3. Open **Authentication → Sign-in method** and enable **Email/Password** and **Google**. Save each provider.
4. Open **Authentication → Settings → Authorized domains** and make sure `localhost` is listed for local development. Add your deployed domain before deploying.
5. In **Project settings → General → Your apps**, copy the Web App config values into the matching `VITE_FIREBASE_*` variables in `.env`.
6. Restart the Vite dev server after creating or editing `.env`.
7. Open **Firestore Database → Create database** in the Firebase Console. Choose a location and create the database.
8. In Firestore **Rules**, replace the starter rules with the contents of `firestore.rules`, then click **Publish**. These rules allow each signed-in user to read and change only their own tasks.
9. Return to StudyNest and add a task. It should appear in Firestore under `users/{your-uid}/tasks`.

Tasks created after this Firestore update are stored online. Tasks previously stored only in the browser's localStorage are not automatically migrated; keep the old project/browser data until you have copied anything important.

**Important:** Keep `.env` private and out of GitHub. Never share Firebase service-account credentials. The Firebase Web API key is intended for client apps; protect your data with the Firestore security rules in `firestore.rules`.

## Project structure

```
src/
  firebase/firebase.config.js   Firebase init (keys from .env)
  context/                      AuthContext, AuthProvider, useAuth hook
  routes/Router.jsx             createBrowserRouter routes
  components/                   Navbar, PrivateRoute, GuestRoute, FormField, TaskForm, TaskItem...
  pages/                        Home, Login, Register, Dashboard, Profile, NotFound
  utils/validate.js             Validation rules + Firebase error messages
```
