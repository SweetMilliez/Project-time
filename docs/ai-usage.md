# AI Usage Documentation

## Overview
During the development of **PlanX**, AI tools were used strictly as a debugging, troubleshooting, and development support assistant in accordance with the course guidelines. All application architecture, UI implementation, and code were written by our team.

## Areas of Support

### 1. Native Android Build & Microphone Access
* **Challenge:** Live on-device speech recognition required native Android permissions and hardware microphone access that were not supported when running the app inside standard Expo Go.
* **How AI Helped:** AI helped diagnose the limitation with Expo Go and guided us toward generating a native development build (`npx expo prebuild` / `npx expo run:android`) and configuring an Android Studio emulator with a Google Play system image so the microphone input and speech recognition APIs could be tested properly.
* **Application:** We configured the Android Virtual Device (AVD) microphone settings in Android Studio, ran the native build locally, and verified live voice-to-task capture on the emulator.

### 2. Debugging & Environment Troubleshooting
* **Challenge:** During local setup and integration with Supabase and native dependencies, we encountered environment variable loading issues and build configuration errors.
* **How AI Helped:** AI assisted in interpreting error logs, verifying `.env` naming conventions (`EXPO_PUBLIC_` prefixes), and troubleshooting dependency mismatches during local Android builds.
* **Application:** We reviewed each suggested fix against official Expo and Supabase documentation before updating our local configuration and README setup instructions.

### 3. Scope Management & Documentation
* **Challenge:** Time constraints required adjusting certain planned features (such as replacing external AI transcription with on-device speech recognition and deferring push notifications) while maintaining a functional core MVP.
* **How AI Helped:** AI served as a sounding board to evaluate simpler, reliable alternatives and helped organize our scope adjustments clearly for project documentation.
