/**
 * Multi-language configuration and browser Web Speech API wrapper
 * supporting Spanish, Quechua (Runasimi), Aymara (Aymar aru), and English.
 */

export type Lang = "es" | "qu" | "ay" | "en";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "es", label: "Español" },
  { id: "qu", label: "Runasimi" },
  { id: "ay", label: "Aymar aru" },
  { id: "en", label: "English" },
];

/** Speaks text aloud using browser synthesis when available. */
export function speak(text: string, lang: Lang): void {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  // Quechua/Aymara lack widespread native TTS voices in browsers; fallback to es-BO cadence.
  utterance.lang = lang === "en" ? "en-US" : "es-BO";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

/** Immediately halts any active speech synthesis playback. */
export function stopSpeak(): void {
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}
