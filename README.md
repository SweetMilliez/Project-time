# PlanX

PlanX is an Android planner app for students. Keep your schedule and your to-dos in one place, and just say what you need to do: PlanX listens through the microphone, turns your words into text, and splits them into tasks and meetings with the right dates ("Meeting with Sam Friday at 3, finish the lab report by Monday"). It has a fun, cartoony graffiti look so planning feels less like a chore.

This is our team project for CPRG 303A Mobile Application Development at SAIT. The app is free, has no ads, and is not published on the Play Store.

## Team: Goofy Goobers

| Name | GitHub | Main role |
|---|---|---|
| Millie Taylor | [@SweetMilliez](https://github.com/SweetMilliez) | Navigation, user flows, Supabase and login |
| Raina Moody | [@pinkandflowers](https://github.com/pinkandflowers) | Screens and mockups (Schedule, Tasks) |
| Yassine Ouzzi | [@yassineouzzi](https://github.com/yassineouzzi) | Design system, theme and shared components, Record feature |

Project board: [Productivity/Organizational App Project](https://github.com/users/SweetMilliez/projects/1)

## Features (MVP)

- **Sign up, log in, log out**, and stay logged in after closing the app (Supabase Auth)
- **Tasks:** add, edit, check off and delete to-dos with a category and a due date typed in plain words ("tomorrow 3pm")
- **Schedule:** a strip of days with your tasks and meetings for the picked day, today marked in Aqua
- **Record (voice to tasks):** tap the mic, talk, and PlanX writes down what you said. Fix the text if needed, then review the tasks and meetings it found (title, type, category, date) and save the ones you want. Notes are saved so you can use them again
- **Settings:** System / Light / Dark theme (remembered on the phone) and log out
- Every list handles loading, error, empty and data states, and every category shows an icon and a label, not only a colour

What changed from our original plan, and why, is in [docs/scope-changes.md](docs/scope-changes.md).

## Tech stack

- [Expo](https://expo.dev) (SDK 58) and React Native with TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction) for tab and stack navigation
- [Supabase](https://supabase.com) for login and the database
- [expo-speech-recognition](https://github.com/jamsch/expo-speech-recognition) for speech to text (uses Android's built-in speech recognition, free, no API key)
- [chrono-node](https://github.com/wanasit/chrono) to find dates and times in what the user said
- React Hook Form + Zod for forms, AsyncStorage for settings saved on the phone

## Run the app locally

### What you need

- [Node.js](https://nodejs.org) 20 or newer
- [Git](https://git-scm.com)
- One of these to run the app:
  - An Android phone with the [Expo Go](https://expo.dev/go) app, or
  - An Android emulator from [Android Studio](https://docs.expo.dev/workflow/android-studio-emulator/)

### Steps

1. Clone the repo and go into the folder

   ```bash
   git clone https://github.com/SweetMilliez/Project-time.git
   cd Project-time
   ```

2. Install the packages

   ```bash
   npm install
   ```

3. Make the environment file. Copy `.env.example` to a new file called `.env` and fill in the two values. Team members get them on Teams, and our instructor gets them in our Brightspace submission. Never commit `.env`.

   ```bash
   cp .env.example .env
   ```

   ```
   EXPO_PUBLIC_SUPABASE_URL=...
   EXPO_PUBLIC_SUPABASE_ANON_KEY=...
   ```

4. Start the app. There are two ways:

   **A. Quick start with Expo Go (everything except the microphone)**

   ```bash
   npx expo start
   ```

   Then scan the QR code with the Expo Go app on an Android phone, or start an Android emulator and press `a`. In Expo Go the Record tab still works, but you type or paste your notes instead of speaking, because Expo Go does not include the speech recognition module.

   **B. Full app with voice (development build)**

   Needs [Android Studio](https://docs.expo.dev/workflow/android-studio-emulator/) with an emulator (or a phone with USB debugging on). This builds the app with the speech recognition module:

   ```bash
   npx expo run:android
   ```

   The first build takes a few minutes. On an emulator, use a system image **with Google Play** so Google speech recognition is installed, and turn on the microphone in the emulator settings (Extended controls > Microphone > "Virtual microphone uses host audio input").

If something looks broken after pulling new changes, run `npm install` and then `npx expo start --clear`.

### Setting up your own Supabase project (only needed if you are not using ours)

1. Make a free project at [supabase.com](https://supabase.com)
2. Open the SQL Editor, paste everything from [supabase/supabase-setup.sql](supabase/supabase-setup.sql) and run it. It makes the `tasks` and `transcripts` tables with Row Level Security, so each user only sees their own data
3. In Authentication > Sign In / Providers > Email, turn off **Confirm email** so new accounts can log in right away
4. Copy the Project URL and the anon (publishable) key from Project Settings > API into your `.env`

## Project structure

```
src/app/            screens and navigation (Expo Router, every file is a screen)
  (tabs)/           Schedule, Tasks, Record and Settings tabs
  task/             Add task and Edit task screens
  review.tsx        review the tasks found in your notes
  login.tsx, signup.tsx
src/components/     shared components (Button, Sticker card, CategoryChip, EmptyState, TaskEditor...)
src/context/        AuthContext (who is logged in) and ThemeContext (light or dark)
src/lib/            supabase.ts, db.ts (database calls), storage.ts (AsyncStorage),
                    parseTasks.ts (notes to tasks), speech.ts (speech recognition)
src/schemas/        Zod rules for the forms
src/theme/          colours, fonts, spacing and categories from our design system
supabase/           SQL to set up the database
assets/           app icon, splash screen and images used by the app
design/           design standards, screen template, flows, mockups and art
docs/             team charter, architecture, SMART goals, sprint plan, scope changes
```

## How we work

- Every task is an issue on the project board, with the mockup or flow it comes from
- Each person works on their own branch and makes a pull request
- Pull before you push, and run `npx expo lint` and `npx tsc --noEmit` before every push (both pass right now)

## Attributions

- **Fonts:** [Lilita One](https://fonts.google.com/specimen/Lilita+One), [Nunito](https://fonts.google.com/specimen/Nunito) and [Permanent Marker](https://fonts.google.com/specimen/Permanent+Marker) from Google Fonts, under the SIL Open Font License 1.1
- **Icons:** [Phosphor Icons](https://phosphoricons.com), MIT License
- **Framework and libraries:** [Expo](https://expo.dev) and [React Native](https://reactnative.dev) (MIT), [Supabase](https://supabase.com) (supabase-js, MIT), [expo-speech-recognition](https://github.com/jamsch/expo-speech-recognition) by jamsch (MIT), [chrono-node](https://github.com/wanasit/chrono) (MIT), [React Hook Form](https://react-hook-form.com) (MIT), [Zod](https://zod.dev) (MIT), [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) (MIT)
- **Speech recognition:** done by Google's speech services on the Android device
- **Course material:** the app structure (AuthContext, AuthGuard, lib/supabase.ts, lib/storage.ts, React Hook Form + Zod forms, the four UI states, Row Level Security) follows the CPRG 303 Campus Hub lessons
- **Artwork:** the PlanX logo, app icon, launch screen and empty-state pictures were made by our team with help from AI (Claude by Anthropic). What we asked for is in [design/ai-prompts.md](design/ai-prompts.md). No characters or art from any show or brand were used.
- **AI help with code and docs:** we used Claude by Anthropic to help write some code and documentation. The team reviewed and tested everything.

## License

See [LICENSE](LICENSE).
