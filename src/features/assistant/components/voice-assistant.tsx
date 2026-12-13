import { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { speak, stopSpeak, type Lang } from "@/core/i18n/speech";
import { parseVoiceCommand, type VoiceCommand } from "@/features/assistant/services/voice-commands";

export type { VoiceCommand };

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: SpeechRecognitionResultItem | undefined;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResult>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

const REPLIES: Record<
  Lang,
  {
    listening: string;
    heard: (s: string) => string;
    city: (c: string) => string;
    unknown: string;
    unsupported: string;
  }
> = {
  es: {
    listening: "Te escucho…",
    heard: (s) => `Entendí: “${s}”.`,
    city: (c) => `Perfecto, destino ${c} seleccionado.`,
    unknown: "No entendí bien. Puedes decir, por ejemplo: “Quiero ir a Cochabamba mañana”.",
    unsupported: "Tu navegador no admite reconocimiento de voz. Usa los botones táctiles.",
  },
  en: {
    listening: "Listening…",
    heard: (s) => `I heard: “${s}”.`,
    city: (c) => `Great, destination ${c} selected.`,
    unknown: "I did not understand. Try: “I want to go to Cochabamba tomorrow”.",
    unsupported: "Your browser does not support voice recognition. Use the touch buttons.",
  },
  qu: {
    listening: "Uyariykuway…",
    heard: (s) => `Uyarisqa: “${s}”.`,
    city: (c) => `Allin, ${c} riyta akllarqanki.`,
    unknown: "Mana allintachu uyarinikuy. “Cochabamba-man ripusaq” nispa rimay.",
    unsupported: "Kamaqniyki mana kunka uyariyta atinchu. Botonkunata llamk'ay.",
  },
  ay: {
    listening: "Ulist'awa…",
    heard: (s) => `Ulist'a: “${s}”.`,
    city: (c) => `Waliki, ${c} sarawixa ajlliwt'a.`,
    unknown: "Jan sum ulist'äwa. “Cochabamba saraski” sasti'asma.",
    unsupported: "Kamaqim jan kunka ist'apxani. Botonunaka apiliri.",
  },
};

/** Floating voice-command trigger wired to Web SpeechRecognition when available. */
export function VoiceAssistant({
  lang,
  onCommand,
}: {
  lang: Lang;
  onCommand: (cmd: VoiceCommand, transcript: string) => void;
}) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [supported, setSupported] = useState(true);
  const recRef = useRef<SpeechRecognitionInstance | null>(null);
  const r = REPLIES[lang] ?? REPLIES.es;

  useEffect(() => {
    return () => {
      recRef.current?.stop();
      stopSpeak();
    };
  }, []);

  const start = () => {
    const w = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      setSupported(false);
      speak(r.unsupported, lang);
      return;
    }
    stopSpeak();
    const rec = new Ctor();
    rec.lang = lang === "en" ? "en-US" : "es-BO";
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    recRef.current = rec;
    setTranscript("");
    setListening(true);
    speak(r.listening, lang);
    let answered = false;
    let lastText = "";
    const answer = (text: string) => {
      if (answered || !text.trim()) return;
      answered = true;
      setListening(false);
      const cmd = parseVoiceCommand(text);
      onCommand(cmd, text);
      const reply = cmd.to
        ? `${r.heard(text)} ${r.city(cmd.to)}`
        : `${r.heard(text)} ${cmd.category || cmd.dayNight || cmd.tomorrow ? "" : r.unknown}`;
      speak(reply, lang);
    };
    rec.onresult = (e) => {
      const last = e.results[e.results.length - 1];
      const item = last?.[0];
      if (!last || !item) return;
      const text = item.transcript;
      lastText = text;
      setTranscript(text);
      if (last.isFinal) answer(text);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => {
      answer(lastText);
      setListening(false);
    };
    rec.start();
  };

  const stop = () => {
    recRef.current?.stop();
    setListening(false);
  };

  return (
    <div className="voice-assistant">
      {listening && (
        <p className="voice-status" role="status" aria-live="polite">
          <span className="voice-ring">
            <i />
            <i />
          </span>
          {r.listening}
        </p>
      )}
      {transcript && (
        <p className="voice-transcript" role="status" aria-live="polite">
          “{transcript}”
        </p>
      )}
      {!supported && (
        <p className="voice-unsupported" role="alert">
          {r.unsupported}
        </p>
      )}
      <Button
        variant="ghost"
        className={listening ? "voice-fab listening" : "voice-fab"}
        onClick={listening ? stop : start}
        aria-label={lang === "en" ? "Talk to CopaBot" : "Hablar con CopaBot"}
        aria-pressed={listening}
      >
        {listening ? <MicOff /> : <Mic />}
        <span className="voice-fab-label">
          {listening ? r.listening : lang === "en" ? "Voice" : "Voz CopaBot"}
        </span>
        {listening && (
          <span className="voice-pulse">
            <i />
            <i />
            <i />
          </span>
        )}
      </Button>
    </div>
  );
}
