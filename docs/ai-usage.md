# AI Usage Documentation

**Team Members:** Gradon-Jones, Raina • Ouzzi, Yassine • Taylor, Millie

## Overview
During the development of **PlanX**, AI tools were used strictly as a debugging, troubleshooting, documentation drafting, and development support assistant in accordance with the course guidelines. All application architecture, UI implementation, and source code were written by our team.

## Areas of Support

### 1. Native Android Build & Microphone Access
* **Challenge:** Live on-device speech recognition required native Android permissions and hardware microphone access that were not supported when running the app inside standard Expo Go.
* **How AI Helped:** AI helped diagnose the limitation with Expo Go and guided us toward generating a native development build (`npx expo run:android`) and configuring an Android Studio emulator with a Google Play system image so the microphone input and speech recognition APIs could be tested properly.
* **Application:** We configured the Android Virtual Device (AVD) microphone settings in Android Studio, ran the native build locally, and verified live voice-to-task capture on the emulator.

### 2. Debugging & Environment Troubleshooting
* **Challenge:** During local setup and integration with Supabase and native dependencies, we encountered environment variable loading issues, database permission errors (`42501`), and Windows path length build failures.
* **How AI Helped:** AI assisted in interpreting error logs, verifying `.env` naming conventions (`EXPO_PUBLIC_` prefixes), and troubleshooting build and Supabase role grant issues.
* **Application:** We reviewed each suggested fix against official Expo and Supabase documentation before updating our local configuration and SQL setup files.

### 3. Scope Management & Documentation Drafting
* **Challenge:** Time constraints required adjusting certain planned features (such as replacing external AI transcription with on-device speech recognition and deferring push notifications) while maintaining a functional core MVP and clear project documentation.
* **How AI Helped:** AI served as a sounding board to evaluate simpler, reliable local alternatives and assisted in drafting and structuring project documentation (including README setup notes, scope change summaries, and submission documents).
* **Application:** Our team reviewed, edited, and verified all drafted documentation to ensure it accurately reflected our implementation and decisions.
