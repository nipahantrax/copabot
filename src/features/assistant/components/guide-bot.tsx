import { useEffect, useRef, useState } from "react";
import { ArrowRight, Compass, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  buildSalesBotReply,
  type BotAction,
  type BotBookingContext,
} from "@/features/assistant/services/sales-bot";
import { speak, stopSpeak, type Lang } from "@/core/i18n/speech";

type Msg = {
  from: "bot" | "user";
  text: string;
  actions?: BotAction[];
};

const GREETINGS: Record<Lang, string> = {
  es: "¡Hola! Soy CopaBot, tu asesor de viajes y boletos (100% local, sin IA). Conozco los 9 departamentos, horarios, hoteles aliados, negocios locales y contactos de emergencia. ¿En qué te ayudo hoy?",
  en: "Hi! I am CopaBot, your offline ticket & travel concierge (zero AI). I know all 9 departments, schedules, partner hotels, local businesses, and emergency contacts. How can I help?",
  qu: "Allin punchay! Ñuqaqa CopaBot kani. 9 suyukunata, horariokunata, hotelkunatapas riqsini. ¿Mayman ripunki?",
  ay: "Kamisaki! Naya CopaBot-äthwa. 9 markanakampi pachanakampi hotelanakampi uñjta. ¿Kawkiru sarañ munta?",
};

const QUICK_PROMPTS: Record<Lang, string[]> = {
  es: [
    "2 Leito a Santa Cruz mañana",
    "Hoteles y turismo en Beni",
    "Emergencias en La Paz",
    "Tipos de bus",
    "Salidas hoy a Pando",
  ],
  en: [
    "2 Leito to Santa Cruz tomorrow",
    "Hotels and tourism in Beni",
    "Emergencies in La Paz",
    "Bus types",
    "Departures today to Pando",
  ],
  qu: ["Salidas hoy", "Tipos de bus", "Hoteles en Beni", "La Paz · 400 Bs"],
  ay: ["Salidas hoy", "Tipos de bus", "Hoteles en Beni", "Oruro · 350 Bs"],
};

/**
 * Interactive sales, directory, and emergency assistant drawer.
 * Translates natural queries into executable booking or city-directory actions.
 */
export function GuideBot({
  bookingContext,
  open,
  onOpenChange,
  onApplyAction,
}: {
  bookingContext: BotBookingContext;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApplyAction: (action: BotAction) => void;
}) {
  const { lang } = bookingContext;
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: GREETINGS[lang] ?? GREETINGS.es }]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMsgs([{ from: "bot", text: GREETINGS[lang] ?? GREETINGS.es }]);
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopSpeak();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [msgs, open]);

  const sendText = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setInput("");
    const reply = buildSalesBotReply(text, bookingContext);
    setMsgs((prev) => [
      ...prev,
      { from: "user", text },
      { from: "bot", text: reply.text, actions: reply.actions },
    ]);
    speak(reply.text.split("\n")[0] ?? reply.text, lang);
  };

  if (!open) return null;

  return (
    <div
      className="guide-panel glass-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-bot-title"
    >
      <div className="guide-head">
        <Compass size={17} aria-hidden="true" />
        <strong id="guide-bot-title">
          {lang === "en" ? "CopaBot · Sales & Concierge" : "CopaBot · Ventas y Guía"}
        </strong>
        <small>
          {lang === "en" ? "9 depts · hotels & SOS · offline" : "9 dptos · hoteles y SOS · sin IA"}
        </small>
        <Button
          variant="ghost"
          size="icon"
          className="circle-control"
          onClick={() => {
            stopSpeak();
            onOpenChange(false);
          }}
          aria-label={lang === "en" ? "Close assistant" : "Cerrar asistente"}
        >
          <X size={15} />
        </Button>
      </div>
      <div className="guide-body" ref={bodyRef} aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={m.from === "bot" ? "guide-msg-wrap bot" : "guide-msg-wrap user"}>
            <p className={m.from === "bot" ? "guide-msg bot" : "guide-msg user"}>{m.text}</p>
            {m.actions && m.actions.length > 0 && (
              <div className="guide-actions">
                {m.actions.map((act, idx) => (
                  <Button
                    key={idx}
                    type="button"
                    variant="ghost"
                    className="guide-action-btn"
                    onClick={() => onApplyAction(act)}
                  >
                    <span>{act.label}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div
        className="guide-chips"
        aria-label={lang === "en" ? "Quick suggestions" : "Sugerencias rápidas"}
      >
        {(QUICK_PROMPTS[lang] ?? QUICK_PROMPTS.es).map((q) => (
          <Button
            key={q}
            type="button"
            variant="ghost"
            className="guide-chip"
            onClick={() => sendText(q)}
          >
            {q}
          </Button>
        ))}
      </div>
      <div className="guide-input">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendText(input)}
          placeholder={
            lang === "en"
              ? "E.g.: Hotels in Beni or 2 Leito to Sucre"
              : "Ej.: Hoteles en Beni o 2 Leito a Cobija"
          }
          aria-label={lang === "en" ? "Ask the sales concierge" : "Preguntar al asistente"}
        />
        <Button
          size="icon"
          className="guide-send"
          onClick={() => sendText(input)}
          aria-label={lang === "en" ? "Send" : "Enviar"}
        >
          <Send size={15} />
        </Button>
      </div>
    </div>
  );
}
