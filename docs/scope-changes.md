# Scope Changes (PlanX, Phase 3)

This file lists what we changed from the MVP we planned in Phase 1 (architecture document and SMART goals) and Phase II (flows and mockups), and why. The core idea stayed the same: a planner where you can say your tasks out loud and they become tasks and meetings on your schedule.

## Summary

| Planned | What we built instead | Why |
|---|---|---|
| Record audio with `expo-audio`, upload it, and transcribe the saved file with a speech-to-text service through a Supabase Edge Function | Live speech to text while the user talks, using Android's built-in speech recognition (`expo-speech-recognition`) | Free, no API key, no server to run, and the app has to stay free. Transcribing long saved files is not reliable on Android |
| AI that reads the transcript and suggests tasks | Our own rules (`src/lib/parseTasks.ts`) that split the text into sentences and find dates and times with `chrono-node`, plus a Review screen where the user confirms every item | No paid AI service, works the same every time, and the user stays in control of what gets saved |
| Saving the audio recording | Only the text is saved (Saved notes on the Record tab) | Audio files take storage and are private. The text is what the user needs |
| A date and time picker on the Add task screen | A "When" box where you type the date like you would say it ("tomorrow 3pm"), with a live preview and quick buttons (Today, Tomorrow, Next Monday) | Uses the same date reader as the voice feature, so typed and spoken dates work the same, and no extra native module is needed |
| Month calendar view on the Schedule tab | A scrollable strip of days (yesterday plus two weeks) with the items for the picked day | Faster to build and easier to use on a phone. A month view can be added later |
| Reminder notifications (`expo-notifications`) | Not in the MVP | Not enough time to build and test it properly. Overdue tasks are shown in red text with the word "Overdue" instead |

## Details

### Voice to tasks

**Planned:** record a meeting, then turn the audio file into text and tasks.

**Built:** on the Record tab the user taps the Lime mic button and talks. The words show up live while they speak, with a timer and a "Recording" tag. When they stop, they can fix the text, then tap **Make tasks**. The Review screen shows each item PlanX found, with its type (to-do or event/meeting), category and date. The user unticks what they do not want, edits names, and saves.

Example: "Meeting with Sam Friday at 3pm and then finish the lab report by Monday also call the dentist tomorrow" becomes:

- Meeting with Sam: event, Friday 3:00 PM
- Finish the lab report: to-do, School, Monday
- Call the dentist: to-do, Health, tomorrow

**How we adapted:** speech recognition needs a native module, so it only works in a development build (`npx expo run:android`), not in Expo Go. In Expo Go the Record tab shows a message and the user can type or paste notes instead, and the rest of the feature works the same. This way the app always runs, even on a setup without the development build.

**Limits we know about:** recognition quality depends on the phone and needs Google speech services. The date reader can guess wrong on short times (for example "gym at 6" is read as 6 AM), which is why the Review screen lets the user check everything before saving.

### Schedule

**Planned:** a calendar with events and tasks.

**Built:** a strip of days with dots on days that have open items. Today is marked in Aqua. Events show a calendar icon, to-dos show a check circle.

### Notifications

**Planned:** reminders before tasks and meetings.

**Changed:** cut from the MVP for time. It is the first thing we would add next, using `expo-notifications` and the `due_at` time that every task already has.
