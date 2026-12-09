/*
 * speech.ts
 * Loads Android's built-in speech recognition through expo-speech-recognition.
 * The native part only exists in a development build (npx expo run:android).
 * In Expo Go the module is missing, so `speech` is null and the Record screen
 * falls back to typing or pasting notes instead of crashing.
 */
import type { ExpoSpeechRecognitionModule as SpeechModuleType } from "expo-speech-recognition";

let loaded: typeof SpeechModuleType | null = null;
try {
  // require() inside try/catch so a missing native module does not crash the app
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  loaded = require("expo-speech-recognition").ExpoSpeechRecognitionModule as typeof SpeechModuleType;
} catch {
  loaded = null;
}

export const speech = loaded;

// True when the phone can turn speech into text (Google speech services installed)
export function isSpeechAvailable(): boolean {
  try {
    return !!speech && speech.isRecognitionAvailable();
  } catch {
    return false;
  }
}
