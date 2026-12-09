/*
 * record.tsx (Record tab)
 * The voice feature. The user taps the mic and talks ("Meeting with Sam Friday at 3,
 * finish the report by Monday"). Android's speech recognition turns it into text live.
 * The user can fix the text, then "Make tasks" opens the Review screen.
 * Without speech recognition (Expo Go) the user types or pastes notes instead.
 * Saved notes are listed below so they can be turned into tasks again.
 */
import { router, useFocusEffect } from "expo-router";
import { MicrophoneIcon, NotepadIcon, SparkleIcon, StopIcon, TrashIcon } from "phosphor-react-native";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, View } from "react-native";
import AppText from "@/components/AppText";
import Button from "@/components/Button";
import EmptyState from "@/components/EmptyState";
import ErrorBox from "@/components/ErrorBox";
import Screen from "@/components/Screen";
import Sticker from "@/components/Sticker";
import TextField from "@/components/TextField";
import { useTheme } from "@/context/ThemeContext";
import { dayLabel, timeLabel } from "@/lib/dates";
import { deleteTranscript, listTranscripts } from "@/lib/db";
import { isSpeechAvailable, speech } from "@/lib/speech";
import type { Transcript } from "@/lib/types";
import { brand } from "@/theme/colors";

// Turns Android error codes into short messages a user understands
const ERROR_MESSAGES: Record<string, string> = {
  "not-allowed": "PlanX needs the microphone. Allow it in your phone settings, or type your notes instead.",
  "no-speech": "Didn't catch anything. Tap the mic and try again.",
  network: "Speech recognition needs internet on this phone. Check your connection or type your notes.",
  "service-not-allowed": "Speech recognition is turned off on this phone. Type your notes instead.",
  "language-not-supported": "English speech recognition is not installed on this phone.",
};

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

const RecordScreen = () => {
  const { colors } = useTheme();
  const canListen = isSpeechAvailable();
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [text, setText] = useState("");
  const [interim, setInterim] = useState("");
  const [micError, setMicError] = useState<string | null>(null);

  const [notes, setNotes] = useState<Transcript[]>([]);
  const [notesLoading, setNotesLoading] = useState(true);
  const [notesError, setNotesError] = useState<string | null>(null);

  // Listen to the speech recognition events while this screen exists
  useEffect(() => {
    if (!speech) return;
    const subs = [
      speech.addListener("start", () => {
        setIsRecording(true);
        setSeconds(0);
      }),
      speech.addListener("end", () => {
        setIsRecording(false);
        setInterim("");
      }),
      speech.addListener("result", (event) => {
        const said = event.results[0]?.transcript ?? "";
        if (event.isFinal) {
          // Add each finished sentence to the text box
          setText((prev) => (prev ? `${prev.trim()}. ${said}` : said));
          setInterim("");
        } else {
          setInterim(said);
        }
      }),
      speech.addListener("error", (event) => {
        if (event.error !== "aborted") setMicError(ERROR_MESSAGES[event.error] ?? event.message);
        setIsRecording(false);
      }),
    ];
    return () => {
      subs.forEach((s) => s.remove());
      speech?.abort();
    };
  }, []);

  // Recording timer
  useEffect(() => {
    if (!isRecording) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [isRecording]);

  const loadNotes = useCallback(async () => {
    try {
      setNotesError(null);
      setNotes(await listTranscripts());
    } catch (e) {
      setNotesError(e instanceof Error ? e.message : "Could not load your notes.");
    } finally {
      setNotesLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [loadNotes]),
  );

  const startListening = async () => {
    if (!speech) return;
    setMicError(null);
    const permission = await speech.requestPermissionsAsync();
    if (!permission.granted) {
      setMicError(ERROR_MESSAGES["not-allowed"]);
      return;
    }
    speech.start({ lang: "en-US", interimResults: true, continuous: true, addsPunctuation: true });
  };

  const stopListening = () => speech?.stop();

  const makeTasks = () => {
    const all = text.trim();
    if (!all) return;
    router.push({ pathname: "/review", params: { text: all } });
  };

  const removeNote = (note: Transcript) => {
    Alert.alert("Delete this note?", "Tasks made from it stay.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteTranscript(note.id);
            setNotes((list) => list.filter((n) => n.id !== note.id));
          } catch {
            setNotesError("Could not delete that note.");
          }
        },
      },
    ]);
  };

  const shownText = isRecording && interim ? `${text}${text ? " " : ""}${interim}` : text;

  return (
    <Screen title="Record">
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {canListen ? (
          <View style={styles.micArea}>
            {/* Big mic button: Lime to start, Tomato to stop */}
            <Pressable
              onPress={isRecording ? stopListening : startListening}
              accessibilityRole="button"
              accessibilityLabel={isRecording ? "Stop recording" : "Start recording"}
            >
              <View style={[styles.mic, { backgroundColor: isRecording ? colors.danger : colors.accent, borderColor: colors.border }]}>
                {isRecording ? <StopIcon size={48} weight="fill" color={brand.ink} /> : <MicrophoneIcon size={52} weight="bold" color={brand.ink} />}
              </View>
            </Pressable>
            {isRecording ? (
              <>
                <AppText variant="display" accessibilityLiveRegion="polite">
                  {formatTime(seconds)}
                </AppText>
                <AppText variant="marker" tone="danger" style={styles.tilt}>
                  Recording
                </AppText>
              </>
            ) : (
              <AppText tone="muted" style={styles.center}>
                Tap the mic and say what you need to do. Say dates and times like {"“"}Friday at 3{"”"}.
              </AppText>
            )}
          </View>
        ) : (
          <Sticker fill={colors.surfaceAlt} contentStyle={styles.infoBox}>
            <AppText variant="bodyStrong">Voice needs the full app build</AppText>
            <AppText tone="muted">
              Speech to text uses Android{"’"}s speech recognition, which does not run in Expo Go. Type or paste your
              notes below and PlanX will still turn them into tasks. See the README for the development build.
            </AppText>
          </Sticker>
        )}

        {micError && <ErrorBox message={micError} />}

        <TextField
          label={canListen ? "What PlanX heard (you can fix it)" : "Your notes"}
          value={shownText}
          onChangeText={setText}
          editable={!isRecording}
          multiline
          placeholder={"Meeting with Sam Friday at 3pm.\nFinish the lab report by Monday.\nCall the dentist tomorrow."}
        />
        <Button title="Make tasks" icon={SparkleIcon} variant="secondary" onPress={makeTasks} disabled={isRecording || !text.trim()} />

        {/* Saved notes (four UI states) */}
        <AppText variant="h2" style={styles.sectionTitle}>
          Saved notes
        </AppText>
        {notesLoading ? (
          <ActivityIndicator color={colors.primary} />
        ) : notesError ? (
          <ErrorBox message={notesError} onRetry={loadNotes} />
        ) : notes.length === 0 ? (
          <EmptyState image={require("../../../assets/images/empty-transcripts.png")} caption="no notes yet" message="Notes you turn into tasks are saved here." />
        ) : (
          notes.map((note) => (
            <Sticker key={note.id} contentStyle={styles.note}>
              <Pressable
                style={styles.noteMain}
                onPress={() => router.push({ pathname: "/review", params: { text: note.text } })}
                accessibilityRole="button"
                accessibilityHint="Opens the note to make tasks from it again"
              >
                <View style={styles.noteHead}>
                  <NotepadIcon size={18} weight="bold" color={colors.primary} />
                  <AppText variant="caption" tone="muted">
                    {dayLabel(new Date(note.created_at))} at {timeLabel(new Date(note.created_at))}
                  </AppText>
                </View>
                <AppText numberOfLines={3}>{note.text}</AppText>
              </Pressable>
              <Pressable onPress={() => removeNote(note)} accessibilityRole="button" accessibilityLabel="Delete note" style={styles.trash} hitSlop={8}>
                <TrashIcon size={22} weight="bold" color={colors.dangerText} />
              </Pressable>
            </Sticker>
          ))
        )}
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, gap: 16, paddingBottom: 40 },
  micArea: { alignItems: "center", gap: 8, paddingVertical: 8 },
  mic: { width: 120, height: 120, borderRadius: 60, borderWidth: 4, alignItems: "center", justifyContent: "center" },
  tilt: { transform: [{ rotate: "-2deg" }] },
  center: { textAlign: "center" },
  infoBox: { padding: 16, gap: 6 },
  sectionTitle: { marginTop: 8 },
  note: { flexDirection: "row", alignItems: "center", padding: 12, gap: 8 },
  noteMain: { flex: 1, gap: 4 },
  noteHead: { flexDirection: "row", alignItems: "center", gap: 6 },
  trash: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
});

export default RecordScreen;
