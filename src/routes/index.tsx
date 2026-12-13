import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownUp,
  Check,
  Clock3,
  CalendarDays,
  Users,
  MapPin,
  Plus,
  Minus,
  Snowflake,
  Armchair,
  Wifi,
  Layers,
  QrCode,
  ShieldCheck,
  Upload,
  MessageCircle,
  Download,
  Printer,
  Sun,
  Moon,
  Volume2,
  AlertCircle,
  Luggage,
  RotateCcw,
  Ticket,
  Sparkles,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { BrandBadge } from "@/components/common/brand-logo";
import { BookingShell, AppHeader, BottomNav } from "@/features/booking/components/shell";
import { CityDetail } from "@/features/booking/components/city-detail";
import { VoiceAssistant } from "@/features/assistant/components/voice-assistant";
import { type VoiceCommand } from "@/features/assistant/services/voice-commands";
import { GuideBot } from "@/features/assistant/components/guide-bot";
import { type BotAction } from "@/features/assistant/services/sales-bot";
import {
  BOLIVIA_DEPARTMENTS,
  SECTORS,
  type Sector,
} from "@/features/tourism/data/bolivia-directory";
import { bookingCopy } from "@/features/booking/copy/booking-copy";
import { speak, stopSpeak, type Lang } from "@/core/i18n/speech";
import {
  arrivalTime,
  availabilitySummary,
  categories,
  DEPARTURE_TIMES,
  departureFare,
  fareTotal,
  hash,
  pickBestSeats,
  routeBaseFare,
  routeDurationHours,
  seatCategory,
  seatStatus,
  TERMINALS,
  validateSeatsBeforeCheckout,
  ARRIVAL_MINUTES,
  MAX_PASSENGERS,
  type Category,
} from "@/features/booking/services/booking-engine";

import bot from "@/assets/copabot.png";
import busPhoto from "@/assets/bus.png";
import fleetPhoto from "@/assets/fleet-official.jpg";
import busDetail from "@/assets/bus-detail.jpg";
import laPaz from "@/assets/city-la-paz.jpg";
import cochabamba from "@/assets/city-cochabamba.jpg";
import santaCruz from "@/assets/city-santa-cruz2.jpg";
import sucre from "@/assets/city-sucre.jpg";
import potosi from "@/assets/city-potosi.jpg";
import oruro from "@/assets/city-oruro.jpg";
import tarija from "@/assets/city-tarija.jpg";
import beni from "@/assets/city-beni.jpg";
import pando from "@/assets/city-pando.jpg";

import attrCristo from "@/assets/attr-cristo.jpg";
import attrCerro from "@/assets/attr-cerro.jpg";
import attrTeleferico from "@/assets/attr-teleferico.jpg";
import attrSucreLibertad from "@/assets/attr-sucre-libertad.jpg";
import attrSucreCretacico from "@/assets/attr-sucre-cretacico.jpg";
import attrSucreRecoleta from "@/assets/attr-sucre-recoleta.jpg";
import attrSucreMercado from "@/assets/attr-sucre-mercado.jpg";
import attrSucreTarabuco from "@/assets/attr-sucre-tarabuco.jpg";
import attrLapazLuna from "@/assets/attr-lapaz-luna.jpg";
import attrLapazJaen from "@/assets/attr-lapaz-jaen.jpg";
import attrLapazBrujas from "@/assets/attr-lapaz-brujas.jpg";
import attrLapazKilli from "@/assets/attr-lapaz-killikilli.jpg";
import attrCbbaCancha from "@/assets/attr-cbba-cancha.jpg";
import attrCbbaPortales from "@/assets/attr-cbba-portales.jpg";
import attrCbbaAlalay from "@/assets/attr-cbba-alalay.jpg";
import attrCbbaTunari from "@/assets/attr-cbba-tunari.jpg";
import attrSczGuembe from "@/assets/attr-scz-guembe.jpg";
import attrSczPlaza from "@/assets/attr-scz-plaza.jpg";
import attrSczLomas from "@/assets/attr-scz-lomas.jpg";
import attrSczJardin from "@/assets/attr-scz-jardin.jpg";
import attrSczSamaipata from "@/assets/attr-scz-samaipata.jpg";
import attrPtMoneda from "@/assets/attr-pt-moneda.jpg";
import attrPtTorre from "@/assets/attr-pt-torre.jpg";
import attrPtTeresa from "@/assets/attr-pt-teresa.jpg";
import attrPtCentro from "@/assets/attr-pt-centro.jpg";
import attrOrSocavon from "@/assets/attr-or-socavon.jpg";
import attrOrMuseo from "@/assets/attr-or-museo.jpg";
import attrOrVirgen from "@/assets/attr-or-virgen.jpg";
import attrOrMercado from "@/assets/attr-or-mercado.jpg";
import attrOrSajama from "@/assets/attr-or-sajama.jpg";
import attrTjVino from "@/assets/attr-tj-vino.jpg";
import attrTjCasa from "@/assets/attr-tj-casa.jpg";
import attrTjLoma from "@/assets/attr-tj-loma.jpg";
import attrTjRepresa from "@/assets/attr-tj-represa.jpg";
import attrTjPlaza from "@/assets/attr-tj-plaza.jpg";
import attrBeniSuarez from "@/assets/attr-beni-suarez.jpg";
import attrBeniMamore from "@/assets/attr-beni-mamore.jpg";
import attrBeniMoxos from "@/assets/attr-beni-moxos.jpg";
import attrPandoAcre from "@/assets/attr-pando-acre.jpg";
import attrPandoManuripi from "@/assets/attr-pando-manuripi.jpg";
import attrPandoPlaza from "@/assets/attr-pando-plaza.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trans Copacabana 1 MEM | Boletería digital" },
      {
        name: "description",
        content:
          "Planea tu viaje por los 9 departamentos de Bolivia con CopaBot: destinos, buses de dos pisos, hoteles aliados y boleto digital de demostración.",
      },
      { property: "og:title", content: "Trans Copacabana 1 MEM | Tu próximo viaje" },
      {
        property: "og:description",
        content:
          "Boletería digital móvil con CopaBot, los 9 departamentos de Bolivia y selección de asientos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookingApp,
});

const CITY_IMAGES: Record<string, string> = {
  "La Paz": laPaz,
  Cochabamba: cochabamba,
  "Santa Cruz": santaCruz,
  Sucre: sucre,
  Potosí: potosi,
  Oruro: oruro,
  Tarija: tarija,
  Trinidad: beni,
  Cobija: pando,
};

const attractionImages: Record<string, string> = {
  "or-virgen": attrOrVirgen,
  "or-mercado": attrOrMercado,
  "or-sajama": attrOrSajama,
  "tj-vino": attrTjVino,
  "tj-casa": attrTjCasa,
  "tj-loma": attrTjLoma,
  "tj-represa": attrTjRepresa,
  "tj-plaza": attrTjPlaza,
  "scz-jardin": attrSczJardin,
  "scz-samaipata": attrSczSamaipata,
  "pt-moneda": attrPtMoneda,
  "pt-torre": attrPtTorre,
  "pt-teresa": attrPtTeresa,
  "pt-centro": attrPtCentro,
  "or-socavon": attrOrSocavon,
  "or-museo": attrOrMuseo,
  cristo: attrCristo,
  cerro: attrCerro,
  teleferico: attrTeleferico,
  "sucre-libertad": attrSucreLibertad,
  "sucre-cretacico": attrSucreCretacico,
  "sucre-recoleta": attrSucreRecoleta,
  "sucre-mercado": attrSucreMercado,
  "sucre-tarabuco": attrSucreTarabuco,
  "lapaz-luna": attrLapazLuna,
  "lapaz-jaen": attrLapazJaen,
  "lapaz-brujas": attrLapazBrujas,
  "lapaz-killikilli": attrLapazKilli,
  "cbba-cancha": attrCbbaCancha,
  "cbba-portales": attrCbbaPortales,
  "cbba-alalay": attrCbbaAlalay,
  "cbba-tunari": attrCbbaTunari,
  "scz-guembe": attrSczGuembe,
  "scz-plaza": attrSczPlaza,
  "scz-lomas": attrSczLomas,
  "beni-suarez": attrBeniSuarez,
  "beni-mamore": attrBeniMamore,
  "beni-moxos": attrBeniMoxos,
  "pando-acre": attrPandoAcre,
  "pando-manuripi": attrPandoManuripi,
  "pando-plaza": attrPandoPlaza,
};

type Passenger = {
  name: string;
  document: string;
  kind: string;
  extension: string;
  minor: boolean;
  senior: boolean;
};

const newPassenger = (): Passenger => ({
  name: "",
  document: "",
  kind: "C.I.",
  extension: "LP",
  minor: false,
  senior: false,
});

type SavedTicket = {
  code: string;
  from: string;
  to: string;
  date: string;
  time: string;
  category: string;
  seats: number[];
  passengers: {
    name: string;
    kind: string;
    document: string;
    extension: string;
    minor?: boolean;
    senior?: boolean;
  }[];
  total: number;
  status: string;
};

const BOOKING_KEY = "tc1mem-booking";
const TICKETS_KEY = "tc1mem-tickets";

function money(n: number) {
  return n.toLocaleString("es-BO", { maximumFractionDigits: 2 });
}

function dayDate(d: string, lang: Lang) {
  return d
    ? new Date(`${d}T12:00`).toLocaleDateString(lang === "en" ? "en-GB" : "es-BO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";
}

function Next({
  children,
  onClick,
  disabled = false,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const fire = () => {
    if (loading || disabled) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onClick();
    }, 360);
  };
  return (
    <Button
      className={loading ? "primary-action loading" : "primary-action"}
      disabled={disabled || loading}
      onClick={fire}
    >
      <span>{children}</span>
      <span className="action-circle">
        <ArrowRight />
      </span>
      {loading && (
        <span className="load-bar">
          <i />
        </span>
      )}
    </Button>
  );
}

function CopaBot({
  text,
  lang,
  voice,
  welcome = false,
}: {
  text: string;
  lang: Lang;
  voice: boolean;
  welcome?: boolean;
}) {
  const [talking, setTalking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const play = () => {
    setTalking(true);
    speak(text, lang);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setTalking(false), Math.max(2500, text.length * 70));
  };
  useEffect(() => {
    if (voice) {
      setTalking(true);
      speak(text, lang);
      timer.current = setTimeout(() => setTalking(false), Math.max(2500, text.length * 70));
    } else {
      setTalking(false);
    }
    return () => {
      stopSpeak();
      if (timer.current) clearTimeout(timer.current);
    };
  }, [text, lang, voice]);

  return (
    <div className={welcome ? "copabot welcome-bot" : "copabot step-bot"}>
      <Button
        variant="ghost"
        className="bot-button"
        onClick={play}
        aria-label={`${bookingCopy[lang].listen} CopaBot: ${text}`}
      >
        <img
          src={bot}
          alt="CopaBot"
          className={talking ? "bot-speaking" : "bot-greeting"}
          width={1024}
          height={1024}
        />
        {talking && (
          <span className="voice-bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        )}
      </Button>
      <div className="bot-caption" aria-live="polite">
        <span className="bot-name">
          <span className="status-dot" aria-hidden="true" />
          CopaBot <span>· {lang === "en" ? "Virtual ticket agent" : "Boletero Virtual"}</span>
          <Volume2 size={12} aria-hidden="true" />
        </span>
        <p>{text}</p>
      </div>
    </div>
  );
}

function BookingApp() {
  const [step, setStep] = useState(-1);
  const [lang, setLang] = useState<Lang>("es");
  const [voice, setVoice] = useState(false);
  const t = bookingCopy[lang];
  const [from, setFrom] = useState("La Paz");
  const [to, setTo] = useState("Cochabamba");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  const [count, setCount] = useState(1);
  const [passengers, setPassengers] = useState<Passenger[]>([newPassenger()]);
  const [time, setTime] = useState("20:30");
  const [cat, setCat] = useState<Category>("leito");
  const [floor, setFloor] = useState(1);
  const [seats, setSeats] = useState<number[]>([]);
  const [sectorFilter, setSectorFilter] = useState<"Todos" | Sector>("Todos");
  const [timeFilter, setTimeFilter] = useState("all");
  const [proof, setProof] = useState<{ url: string; name: string } | null>(null);
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");
  const [hasTicket, setHasTicket] = useState(false);
  const [notice, setNotice] = useState("");
  const [seatAnnouncement, setSeatAnnouncement] = useState("");
  const [seatFeedback, setSeatFeedback] = useState<{
    message: string;
    switchTo?: Category;
    replaceSeats?: number[];
  } | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [detailCity, setDetailCity] = useState<string | null>(null);
  const [savedTickets, setSavedTickets] = useState<SavedTicket[]>([]);
  const seatGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = new Date();
    const local = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    setDate(local);
    setToday(local);
    try {
      const raw = localStorage.getItem(BOOKING_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s.from) setFrom(s.from);
        if (s.to) setTo(s.to);
        if (s.date && s.date >= local) setDate(s.date);
        if (s.time) setTime(s.time);
        if (s.cat === "leito" || s.cat === "cama" || s.cat === "semi") {
          setCat(s.cat);
          setFloor(s.cat === "leito" ? 1 : 2);
        }
        if (Array.isArray(s.seats)) setSeats(s.seats);
        if (Array.isArray(s.passengers) && s.passengers.length) setPassengers(s.passengers);
        if (typeof s.count === "number" && s.count >= 1 && s.count <= MAX_PASSENGERS) {
          setCount(s.count);
        }
        if (s.phone) setPhone(s.phone);
        if (typeof s.step === "number" && s.step >= 0 && s.step <= 8) setStep(s.step);
        if (s.hasTicket) setHasTicket(true);
      }
      const tk = localStorage.getItem(TICKETS_KEY);
      if (tk) setSavedTickets(JSON.parse(tk));
    } catch {
      /* storage unavailable or malformed */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        BOOKING_KEY,
        JSON.stringify({
          from,
          to,
          date,
          time,
          cat,
          seats,
          passengers,
          count,
          phone,
          step,
          hasTicket,
        }),
      );
    } catch {
      /* ignore storage quota or privacy-mode errors */
    }
  }, [from, to, date, time, cat, seats, passengers, count, phone, step, hasTicket]);

  useEffect(() => {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(savedTickets));
    } catch {
      /* ignore storage quota or privacy-mode errors */
    }
  }, [savedTickets]);

  useEffect(() => {
    return () => {
      if (proof) URL.revokeObjectURL(proof.url);
    };
  }, [proof]);

  const fare = departureFare(from, to, time, cat);
  const total = fareTotal(fare, count, passengers.filter((p) => p.senior).length);
  const category = categories.find((c) => c.id === cat) ?? categories[0];
  const duration = routeDurationHours(from, to);
  const currentAvailability = availabilitySummary(from, to, date, time, savedTickets);
  const seatValidation = validateSeatsBeforeCheckout(
    seats,
    from,
    to,
    date,
    time,
    cat,
    count,
    savedTickets,
  );
  const code = `DEMO-${hash(from + to + date + time + seats.join())
    .toString()
    .padStart(10, "0")}`;

  const go = (n: number) => {
    setStep(n);
    setNotice("");
    setSeatFeedback(null);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const reset = () => {
    setSeats([]);
    setProof(null);
    setPassengers([newPassenger()]);
    setCount(1);
    setHasTicket(false);
    setSeatAnnouncement("");
    setSeatFeedback(null);
    try {
      localStorage.removeItem(BOOKING_KEY);
    } catch {
      /* ignore storage errors */
    }
    go(0);
  };

  const onVoiceCommand = (cmd: VoiceCommand) => {
    if (cmd.to && cmd.to !== from) {
      setTo(cmd.to);
      setSeats([]);
    }
    if (cmd.tomorrow) {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      setDate(iso);
      setSeats([]);
    }
    if (cmd.dayNight) setTimeFilter(cmd.dayNight);
    if (cmd.category) selectCategory(cmd.category);
    if (cmd.to && step <= 0) go(1);
  };

  const update = (i: number, key: keyof Passenger, value: string | boolean) =>
    setPassengers((prev) => prev.map((p, j) => (j === i ? { ...p, [key]: value } : p)));

  const changeCount = (n: number) => {
    setCount(n);
    setPassengers((prev) => Array.from({ length: n }, (_, i) => prev[i] ?? newPassenger()));
    setSeats([]);
  };

  const selectCategory = (id: Category) => {
    setCat(id);
    setSeats([]);
    setSeatFeedback(null);
    setFloor(id === "leito" ? 1 : 2);
  };

  const toggleSeat = (n: number) => {
    const status = seatStatus(n, from, to, date, time, cat, savedTickets);
    if (status === "sold" || status === "occupied") {
      const freeInCat = currentAvailability[cat].seats.filter((x) => !seats.includes(x));
      const replacement = freeInCat[0];
      const msg =
        status === "sold"
          ? lang === "en"
            ? `Seat ${n} was already sold for this departure.`
            : `El asiento ${n} ya fue vendido para esta salida.`
          : lang === "en"
            ? `Seat ${n} is already occupied.`
            : `El asiento ${n} ya está ocupado.`;
      setSeatAnnouncement(msg);
      setSeatFeedback({
        message: replacement
          ? `${msg} ${lang === "en" ? `Seat ${replacement} is free.` : `El asiento ${replacement} está libre.`}`
          : msg,
        ...(replacement
          ? { replaceSeats: [...seats.slice(0, Math.max(0, count - 1)), replacement] }
          : {}),
      });
      return;
    }
    if (status === "other-category") {
      const targetCat = seatCategory(n);
      const targetMeta = categories.find((c) => c.id === targetCat);
      const msg =
        lang === "en"
          ? `Seat ${n} belongs to ${targetMeta?.name} (${targetMeta?.degrees}°).`
          : `El asiento ${n} pertenece a ${targetMeta?.name} (${targetMeta?.degrees}°).`;
      setSeatAnnouncement(msg);
      setSeatFeedback({
        message: msg,
        ...(currentAvailability[targetCat].count >= count ? { switchTo: targetCat } : {}),
      });
      return;
    }
    setSeatFeedback(null);
    setSeats((prev) => {
      const exists = prev.includes(n);
      const next = exists ? prev.filter((x) => x !== n) : prev.length < count ? [...prev, n] : prev;
      setSeatAnnouncement(
        lang === "en"
          ? `Seat ${n} ${exists ? "removed" : "selected"}. ${next.length} of ${count}.`
          : `Asiento ${n} ${exists ? "deseleccionado" : "seleccionado"}. ${next.length} de ${count}.`,
      );
      return next;
    });
  };

  const autoPickSeats = () => {
    const picked = pickBestSeats(currentAvailability[cat].seats, count);
    if (picked.length === 0) {
      setSeatFeedback({
        message:
          lang === "en"
            ? `Not enough free seats in ${category?.name}.`
            : `No hay ${count} asiento(s) libre(s) en ${category?.name}.`,
      });
      return;
    }
    setSeats(picked);
    setSeatFeedback(null);
    setSeatAnnouncement(
      lang === "en"
        ? `Automatically selected seats ${picked.join(", ")}.`
        : `Asientos seleccionados automáticamente: ${picked.join(", ")}.`,
    );
  };

  const handleSeatKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    const cols = floor === 1 ? 3 : 4;
    let delta = 0;
    if (e.key === "ArrowRight") delta = 1;
    else if (e.key === "ArrowLeft") delta = -1;
    else if (e.key === "ArrowDown") delta = cols;
    else if (e.key === "ArrowUp") delta = -cols;
    if (!delta) return;

    const buttons = Array.from(
      seatGridRef.current?.querySelectorAll<HTMLButtonElement>("button.seat") ?? [],
    );
    const idx = buttons.indexOf(e.currentTarget);
    if (idx < 0) return;

    const isBlocked = (btn?: HTMLButtonElement) =>
      !btn || btn.disabled || btn.getAttribute("aria-disabled") === "true";

    e.preventDefault();
    let nextIdx = idx + delta;
    while (nextIdx >= 0 && nextIdx < buttons.length && isBlocked(buttons[nextIdx])) {
      nextIdx += delta > 0 ? 1 : -1;
    }
    if (nextIdx >= 0 && nextIdx < buttons.length && !isBlocked(buttons[nextIdx])) {
      buttons[nextIdx]?.focus();
    }
  };

  const waMessage = `Hola, envío el comprobante de pago para ${from} → ${to}, ${date}, ${time}. ${category?.name}, asientos ${seats.join(", ")}. Total de referencia Bs. ${money(total)}. Esta solicitud viene de una demostración; confirmar tarifa y disponibilidad.`;
  const wa = (number: string) => `https://wa.me/591${number}?text=${encodeURIComponent(waMessage)}`;
  const valid =
    passengers.every((p) => p.name.trim().length > 2 && p.document.trim().length >= 3) &&
    /^\+?[\d\s-]{7,15}$/.test(phone);

  const upload = (file?: File) => {
    if (!file) return;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    ) {
      setError(t.errorFile);
      return;
    }
    setError("");
    setProof({ url: URL.createObjectURL(file), name: file.name });
  };

  const downloadTicket = (tk: SavedTicket) => {
    const content = [
      "TRANS COPACABANA 1 MEM",
      t.sample,
      tk.code,
      `${tk.from} → ${tk.to}`,
      `${tk.date} · ${tk.time}`,
      tk.category,
      `${t.seat}: ${tk.seats.join(", ")}`,
      ...tk.passengers.map(
        (p) => `${p.name} · ${p.kind} ${p.document} ${p.kind === "C.I." ? p.extension : ""}`,
      ),
      `${t.total}: Bs. ${money(tk.total)}`,
      t.early,
    ].join("\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tk.code}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const download = () =>
    downloadTicket({
      code,
      from,
      to,
      date,
      time,
      category: category?.name ?? "",
      seats,
      passengers: passengers.map((p) => ({
        name: p.name,
        kind: p.kind,
        document: p.document,
        extension: p.extension,
        minor: p.minor,
        senior: p.senior,
      })),
      total,
      status: "",
    });

  const confirmTicket = () => {
    const check = validateSeatsBeforeCheckout(
      seats,
      from,
      to,
      date,
      time,
      cat,
      count,
      savedTickets,
    );
    if (!check.ok) {
      setSeatFeedback({
        message:
          lang === "en"
            ? `Seat(s) ${check.conflicts.join(", ")} already sold. Choose free seats to finish.`
            : `El asiento ${check.conflicts.join(", ")} ya fue vendido para esta salida. Elige otro libre.`,
        ...(check.suggestedSeats.length ? { replaceSeats: check.suggestedSeats } : {}),
      });
      go(3);
      return;
    }
    setHasTicket(true);
    setSavedTickets((prev) => [
      ...prev.filter((x) => x.code !== code),
      {
        code,
        from,
        to,
        date,
        time,
        category: category?.name ?? "",
        seats,
        passengers: passengers.map((p) => ({
          name: p.name,
          kind: p.kind,
          document: p.document,
          extension: p.extension,
          minor: p.minor,
          senior: p.senior,
        })),
        total,
        status: lang === "en" ? "Under review" : "En verificación",
      },
    ]);
    go(7);
  };

  const handleBotAction = (action: BotAction) => {
    if (action.type === "open_tickets") {
      setGuideOpen(false);
      go(8);
      return;
    }
    if (action.type === "open_city_detail") {
      setGuideOpen(false);
      setDetailCity(action.city);
      if (step < 0) go(0);
      return;
    }
    const nextCount = action.count ?? count;
    if (action.from) setFrom(action.from);
    if (action.to) setTo(action.to);
    if (action.date) setDate(action.date);
    if (action.time) setTime(action.time);
    if (action.cat) {
      setCat(action.cat);
      setFloor(action.cat === "leito" ? 1 : 2);
    }
    if (action.count || action.seniorCount) {
      setCount(nextCount);
      setPassengers((prev) =>
        Array.from({ length: nextCount }, (_, i) => ({
          ...(prev[i] ?? newPassenger()),
          senior: action.seniorCount ? i < action.seniorCount : (prev[i]?.senior ?? false),
        })),
      );
    }
    setSeats(action.seats ?? []);
    setGuideOpen(false);
    go(action.targetStep);
  };

  const viewTicket = (tk: SavedTicket) => {
    setFrom(tk.from);
    setTo(tk.to);
    setDate(tk.date);
    setTime(tk.time);
    const c = categories.find((x) => x.name === tk.category);
    if (c) {
      setCat(c.id);
      setFloor(c.id === "leito" ? 1 : 2);
    }
    setSeats(tk.seats);
    setPassengers(
      tk.passengers.map((p) => ({
        ...p,
        minor: Boolean(p.minor),
        senior: Boolean(p.senior),
      })),
    );
    setCount(tk.passengers.length);
    setHasTicket(true);
    go(7);
  };

  const selectedGuide = BOLIVIA_DEPARTMENTS.find((g) => g.city === to);

  return (
    <BookingShell>
      <AppHeader
        lang={lang}
        onLang={(l) => {
          stopSpeak();
          setLang(l);
        }}
        voice={voice}
        onVoice={() => {
          stopSpeak();
          setVoice(!voice);
        }}
        back={step >= 0 ? () => go(step - 1) : undefined}
      />

      {step < 0 ? (
        <main className="welcome-screen">
          <div className="welcome-label">
            <span aria-hidden="true" />
            TRANS COPACABANA 1 MEM
          </div>
          <CopaBot text={t.bot[0] ?? ""} lang={lang} voice={voice} welcome />
          <h1>
            {t.welcome.split("\n").map((line, i) => (
              <span key={line} className={i === 1 ? "welcome-light" : ""}>
                {line}
              </span>
            ))}
          </h1>
          <p className="welcome-subtitle">
            {lang === "en" ? "All 9 departments of Bolivia." : "Los 9 departamentos de Bolivia."}
          </p>
          <Next
            onClick={() => {
              setVoice(true);
              go(0);
            }}
          >
            {t.start} <span className="sr-only">&gt;&gt;&gt;</span>
          </Next>
          <div className="welcome-trust">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Marcopolo Paradiso</span>
            <span>·</span>
            <span>9 Departamentos</span>
          </div>
          <section className="welcome-fleet">
            <div className="section-label">
              <span>{t.fleet}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </div>
            <div className="fleet-stage glass-panel">
              <img
                src={fleetPhoto}
                alt="Flota oficial Marcopolo Paradiso Double Decker de Trans Copacabana 1 MEM"
                width={1376}
                height={768}
              />
              <span className="showcase-vignette" aria-hidden="true" />
              <span className="showcase-pill">Double Decker · 2026</span>
            </div>
            <div className="fleet-meta">
              <BrandBadge />
              <span>
                <strong>Trans Copacabana 1 MEM</strong>
                <small>Marcopolo Paradiso DD · Scania / Mercedes-Benz</small>
              </span>
            </div>
          </section>
          <p className="demo-note">{t.demo}</p>
        </main>
      ) : (
        <main className="booking-main">
          <p className="sr-only" aria-live="polite">
            {step >= 0 && step <= 7
              ? `${t.steps[step]} · ${t.titles[step]}`
              : lang === "en"
                ? "My tickets"
                : "Mis boletos"}
          </p>
          {step <= 7 ? (
            <div className="step-progress">
              <span>{t.steps[step]}</span>
              <span>
                0{step + 1} <span className="muted">/ 08</span>
              </span>
              <div className="progress-track">
                {t.steps.map((s, i) => (
                  <Button
                    key={s}
                    variant="ghost"
                    aria-label={`${i + 1} · ${s}`}
                    disabled={i > step}
                    className={i <= step ? "progress-segment complete" : "progress-segment"}
                    onClick={() => go(i)}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <CopaBot text={t.bot[step] ?? ""} lang={lang} voice={voice} />
          <div className="screen-title">
            <h1>{step <= 7 ? t.titles[step] : lang === "en" ? "My tickets" : "Mis boletos"}</h1>
            <p>
              {step <= 7
                ? t.descriptions[step]
                : lang === "en"
                  ? "Check the status of each ticket and download or print it again."
                  : "Consulta el estado de cada boleto y vuelve a descargarlo o imprimirlo."}
            </p>
          </div>

          {step > 0 && step < 7 && (
            <div className="journey-summary">
              <MapPin aria-hidden="true" />
              <strong>
                {from}
                <ArrowRight size={13} aria-hidden="true" />
                {to}
              </strong>
              <span>
                {dayDate(date, lang)}
                {step > 1 ? ` · ${time}` : ""}
              </span>
            </div>
          )}

          {step === 0 && (
            <>
              <section className="journey-form glass-panel">
                <div className="route-inputs">
                  <label>
                    <MapPin aria-hidden="true" />
                    <span>
                      {t.from}
                      <select
                        aria-label={t.from}
                        value={from}
                        onChange={(e) => {
                          setFrom(e.target.value);
                          if (e.target.value === to) {
                            setTo(
                              BOLIVIA_DEPARTMENTS.find((c) => c.city !== e.target.value)?.city ??
                                "Cochabamba",
                            );
                          }
                          setSeats([]);
                        }}
                      >
                        {BOLIVIA_DEPARTMENTS.map((c) => (
                          <option key={c.city} value={c.city}>
                            {c.city} ({c.department})
                          </option>
                        ))}
                      </select>
                      <small>{TERMINALS[from] ?? "Terminal de Buses"}</small>
                    </span>
                  </label>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="swap-button"
                    aria-label="Invertir origen y destino"
                    onClick={() => {
                      setFrom(to);
                      setTo(from);
                      setSeats([]);
                    }}
                  >
                    <ArrowDownUp />
                  </Button>
                  <label>
                    <MapPin aria-hidden="true" />
                    <span>
                      {t.to}
                      <select
                        aria-label={t.to}
                        value={to}
                        onChange={(e) => {
                          setTo(e.target.value);
                          setSeats([]);
                        }}
                      >
                        {BOLIVIA_DEPARTMENTS.filter((c) => c.city !== from).map((c) => (
                          <option key={c.city} value={c.city}>
                            {c.city} ({c.department})
                          </option>
                        ))}
                      </select>
                      <small>{TERMINALS[to] ?? "Terminal de Buses"}</small>
                    </span>
                  </label>
                </div>
                <div className="form-bottom">
                  <label className="date-field">
                    <CalendarDays size={18} aria-hidden="true" />
                    <span>
                      {t.date}
                      <input
                        type="date"
                        aria-label={t.date}
                        min={today}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setSeats([]);
                        }}
                      />
                    </span>
                  </label>
                  <div className="passenger-counter">
                    <span>
                      <Users size={17} aria-hidden="true" />
                      {t.passengers}
                    </span>
                    <div>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Menos pasajeros"
                        disabled={count === 1}
                        onClick={() => changeCount(count - 1)}
                      >
                        <Minus />
                      </Button>
                      <b>{count}</b>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Más pasajeros"
                        disabled={count === MAX_PASSENGERS}
                        onClick={() => changeCount(count + 1)}
                      >
                        <Plus />
                      </Button>
                    </div>
                  </div>
                </div>
              </section>
              <Next onClick={() => go(1)} disabled={!date || date < today || from === to}>
                {t.search}
              </Next>
              <div className="section-heading">
                <h2>{t.destinations}</h2>
                <span>09 {lang === "en" ? "departments" : "departamentos"}</span>
              </div>
              <div
                className="filter-pills"
                role="group"
                aria-label={lang === "en" ? "Regions of Bolivia" : "Sectores de Bolivia"}
              >
                {(["Todos", ...SECTORS] as const).map((sec) => (
                  <Button
                    variant="ghost"
                    key={sec}
                    aria-pressed={sectorFilter === sec}
                    className={sectorFilter === sec ? "filter-pill active" : "filter-pill"}
                    onClick={() => setSectorFilter(sec)}
                  >
                    {sec === "Todos" ? `${t.all} (9)` : sec}
                  </Button>
                ))}
              </div>
              <div className="destination-grid">
                {BOLIVIA_DEPARTMENTS.filter(
                  (c) => (sectorFilter === "Todos" || c.sector === sectorFilter) && c.city !== from,
                ).map((c) => (
                  <Button
                    variant="ghost"
                    key={c.city}
                    aria-label={`${t.to}: ${c.city} (${c.department})`}
                    aria-pressed={to === c.city}
                    onClick={() => setDetailCity(c.city)}
                    className={to === c.city ? "destination-card selected" : "destination-card"}
                  >
                    <img
                      src={CITY_IMAGES[c.city] ?? laPaz}
                      alt={`${c.city}, ${c.department} — ${c.landmark}`}
                      width={384}
                      height={512}
                      loading="lazy"
                    />
                    <span className="destination-overlay" aria-hidden="true" />
                    <span className="destination-dept-tag">{c.department}</span>
                    <span className="destination-copy">
                      <strong>{c.city}</strong>
                      <small>{c.landmark}</small>
                    </span>
                    <span className="destination-arrow" aria-hidden="true">
                      {to === c.city ? <Check /> : <ArrowUpRight />}
                    </span>
                  </Button>
                ))}
              </div>
              {selectedGuide ? (
                <section className="city-info glass-panel">
                  <div className="city-info-head">
                    <h3>
                      {selectedGuide.city} · Dpto. {selectedGuide.department}
                    </h3>
                    <Button
                      type="button"
                      variant="ghost"
                      className="city-info-link"
                      onClick={() => setDetailCity(selectedGuide.city)}
                    >
                      {lang === "en" ? "Hotels & SOS" : "Hoteles y SOS"}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Button>
                  </div>
                  <p>{selectedGuide.intro}</p>
                  <ul>
                    {selectedGuide.attractions.slice(0, 3).map((a) => (
                      <li key={a.name}>
                        <strong>{a.name}</strong>
                        <span>{a.cost}</span>
                      </li>
                    ))}
                    {selectedGuide.lodgings[0] && (
                      <li>
                        <strong>
                          {selectedGuide.lodgings[0].name} (
                          {selectedGuide.lodgings[0].partnerTag ?? selectedGuide.lodgings[0].kind})
                        </strong>
                        <span>Bs. {selectedGuide.lodgings[0].pricePerNightBs}/noche</span>
                      </li>
                    )}
                  </ul>
                </section>
              ) : null}
              <p className="image-note">{t.imageNote}</p>
            </>
          )}

          {step === 1 && (
            <>
              <div className="filter-pills">
                {[
                  { id: "all", label: t.allTimes },
                  { id: "day", label: t.day },
                  { id: "night", label: t.night },
                ].map((f) => (
                  <Button
                    variant="ghost"
                    key={f.id}
                    className={timeFilter === f.id ? "filter-pill active" : "filter-pill"}
                    onClick={() => setTimeFilter(f.id)}
                  >
                    {f.id === "day" ? <Sun /> : f.id === "night" ? <Moon /> : null}
                    {f.label}
                  </Button>
                ))}
              </div>
              <p className="demo-note">
                {t.demoShort} ·{" "}
                {lang === "en" ? "Times are not live" : "Salidas no conectadas en tiempo real"}
              </p>
              <div className="departure-list">
                {DEPARTURE_TIMES.filter(
                  (x) =>
                    timeFilter === "all" ||
                    (Number(x.slice(0, 2)) < 18 ? timeFilter === "day" : timeFilter === "night"),
                ).map((x) => {
                  const sum = availabilitySummary(from, to, date, x, savedTickets);
                  const soldOut = sum.total === 0;
                  return (
                    <Button
                      variant="ghost"
                      key={x}
                      aria-pressed={time === x}
                      disabled={soldOut}
                      onClick={() => {
                        setTime(x);
                        setSeats([]);
                        setSeatFeedback(null);
                      }}
                      className={
                        time === x
                          ? "departure-card glass-panel selected"
                          : "departure-card glass-panel"
                      }
                    >
                      <span className="departure-brand">
                        <BrandBadge />
                        <span>
                          Trans Copacabana 1 MEM
                          <small>Marcopolo Paradiso DD</small>
                        </span>
                        <span className="selection-dot" aria-hidden="true">
                          {time === x && <Check size={12} />}
                        </span>
                      </span>
                      <span className="departure-time">
                        <span>
                          <small>{t.departure}</small>
                          <strong>{x}</strong>
                        </span>
                        <span className="travel-line">
                          <Clock3 size={14} aria-hidden="true" />
                          <small>{duration} h 30 min</small>
                          <i aria-hidden="true" />
                        </span>
                        <span>
                          <small>{t.arrival}</small>
                          <strong>{arrivalTime(x, duration)}</strong>
                        </span>
                      </span>
                      <span className="departure-classes">
                        <span className={sum.leito.count === 0 ? "class-chip empty" : "class-chip"}>
                          Leito · {sum.leito.count}
                        </span>
                        <span className={sum.cama.count === 0 ? "class-chip empty" : "class-chip"}>
                          Cama · {sum.cama.count}
                        </span>
                        <span className={sum.semi.count === 0 ? "class-chip empty" : "class-chip"}>
                          Semi · {sum.semi.count}
                        </span>
                      </span>
                      <span className="departure-bottom">
                        <span>
                          <Wifi size={13} aria-hidden="true" /> USB · A/C
                        </span>
                        <span>
                          {soldOut ? (
                            <b>{lang === "en" ? "Sold out" : "Agotado"}</b>
                          ) : (
                            <>
                              {t.fromPrice} <b>Bs. {sum.semi.fare}</b>
                              <ArrowUpRight size={16} aria-hidden="true" />
                            </>
                          )}
                        </span>
                      </span>
                    </Button>
                  );
                })}
              </div>
              <Next onClick={() => go(2)}>{t.next}</Next>
            </>
          )}

          {step === 2 && (
            <>
              <div className="bus-showcase glass-panel">
                <img
                  className="bus-main-photo"
                  src={busDetail}
                  alt="Interior cabina Leito y Cama de Trans Copacabana 1 MEM"
                  width={1376}
                  height={768}
                />
                <span className="showcase-vignette" aria-hidden="true" />
                <span className="showcase-pill">
                  {category?.name} · {category?.degrees}°
                </span>
              </div>
              <div className="bus-title">
                <img
                  className="bus-mini-cutout"
                  src={busPhoto}
                  alt="Marcopolo Paradiso Double Decker"
                  width={1500}
                  height={880}
                />
                <div>
                  <h2>Marcopolo Paradiso</h2>
                  <p>Double Decker · Scania / Mercedes-Benz</p>
                </div>
              </div>
              <div className="category-list">
                {categories.map((c) => {
                  const avail = currentAvailability[c.id].count;
                  const enough = avail >= count;
                  return (
                    <Button
                      variant="ghost"
                      key={c.id}
                      aria-pressed={cat === c.id}
                      disabled={avail === 0}
                      className={
                        cat === c.id
                          ? "category-card glass-panel selected"
                          : "category-card glass-panel"
                      }
                      onClick={() => selectCategory(c.id)}
                    >
                      <Armchair aria-hidden="true" />
                      <span className="category-copy">
                        <span className="category-head-row">
                          <strong>{c.name}</strong>
                          <span
                            className={
                              avail === 0
                                ? "avail-pill empty"
                                : !enough
                                  ? "avail-pill low"
                                  : "avail-pill"
                            }
                          >
                            {avail === 0
                              ? lang === "en"
                                ? "Sold out"
                                : "Agotado"
                              : `${avail} ${lang === "en" ? "free" : "libres"}`}
                          </span>
                        </span>
                        <small>
                          {c.degrees}° · {t.floor} {c.floor} · {c.layout}
                        </small>
                        <small className="category-tagline">{c.tagline}</small>
                        <span className="category-perks">
                          {c.perks.map((perk) => (
                            <span key={perk}>{perk}</span>
                          ))}
                        </span>
                      </span>
                      <span className="category-price">
                        Bs. {currentAvailability[c.id].fare}
                        <span className="selection-dot" aria-hidden="true">
                          {cat === c.id && <Check size={12} />}
                        </span>
                      </span>
                    </Button>
                  );
                })}
              </div>
              <div
                className="bus-compare glass-panel"
                aria-label={lang === "en" ? "Bus comparison" : "Comparativa de buses"}
              >
                <div>
                  <span>{lang === "en" ? "Class" : "Clase"}</span>
                  <span>{t.floor}</span>
                  <span>{lang === "en" ? "Layout" : "Fila"}</span>
                  <span>{lang === "en" ? "Free" : "Libres"}</span>
                </div>
                {categories.map((c) => (
                  <div key={c.id} className={cat === c.id ? "active" : ""}>
                    <strong>{c.id === "leito" ? "Leito" : c.name}</strong>
                    <span>P{c.floor}</span>
                    <span>{c.layout}</span>
                    <span>{currentAvailability[c.id].count}</span>
                  </div>
                ))}
              </div>
              <div className="spec-grid">
                {[
                  {
                    icon: Snowflake,
                    label: t.air,
                    value: lang === "en" ? "Individual climate" : "Ambiente climatizado",
                  },
                  {
                    icon: Armchair,
                    label: t.recline,
                    value: `${category?.degrees}° · ${category?.name}`,
                  },
                  {
                    icon: Wifi,
                    label: t.amenities,
                    value: lang === "en" ? "Stay connected" : "Conexión a bordo",
                  },
                  {
                    icon: Layers,
                    label: t.floors,
                    value: cat === "leito" ? "2 + 1 · Leito" : "2 + 2 · Cama / Semi Cama",
                  },
                ].map((s) => (
                  <div className="spec-cell glass-panel" key={s.label}>
                    <s.icon aria-hidden="true" />
                    <span>{s.label}</span>
                    <strong>{s.value}</strong>
                  </div>
                ))}
              </div>
              <div className="amenity-row">
                <Luggage size={16} aria-hidden="true" />
                {lang === "en" ? "Chemical toilet · Travel snack" : "Baño químico · Snack de viaje"}
              </div>
              <p className="demo-note">{t.noNormal}</p>
              <Next onClick={() => go(3)}>{t.reserve}</Next>
            </>
          )}

          {step === 3 && (
            <>
              <div className="deck-tabs" role="tablist" aria-label={t.floors}>
                <Button
                  variant="ghost"
                  role="tab"
                  aria-selected={floor === 1}
                  className={floor === 1 ? "active" : ""}
                  onClick={() => {
                    setFloor(1);
                    setSeatAnnouncement(`${t.floor} 1 · Leito 180°`);
                  }}
                >
                  <Layers aria-hidden="true" />
                  {t.floor} 1{" "}
                  <small>
                    Leito 180° · {currentAvailability.leito.count}{" "}
                    {lang === "en" ? "free" : "libres"}
                  </small>
                </Button>
                <Button
                  variant="ghost"
                  role="tab"
                  aria-selected={floor === 2}
                  className={floor === 2 ? "active" : ""}
                  onClick={() => {
                    setFloor(2);
                    setSeatAnnouncement(`${t.floor} 2 · Cama / Semi Cama`);
                  }}
                >
                  <Layers aria-hidden="true" />
                  {t.floor} 2{" "}
                  <small>
                    Cama / Semi · {currentAvailability.cama.count + currentAvailability.semi.count}{" "}
                    {lang === "en" ? "free" : "libres"}
                  </small>
                </Button>
              </div>
              <div className="seat-legend">
                <span>
                  <i className="legend-free" aria-hidden="true" />
                  {t.free}
                </span>
                <span>
                  <i className="legend-selected" aria-hidden="true" />
                  {t.selected}
                </span>
                <span>
                  <i className="legend-taken" aria-hidden="true" />
                  {lang === "en" ? "Sold / Taken" : "Vendido / Ocupado"}
                </span>
                <span>
                  <i className="legend-other" aria-hidden="true" />
                  {lang === "en" ? "Other class" : "Otra clase"}
                </span>
              </div>
              {seats.length < count && currentAvailability[cat].count >= count && (
                <Button
                  type="button"
                  variant="ghost"
                  className="autopick-btn"
                  onClick={autoPickSeats}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  {lang === "en"
                    ? `Auto-pick ${count} best free seat(s)`
                    : `Elegir ${count} mejor(es) asiento(s) libre(s)`}
                </Button>
              )}
              <p className="sr-only" aria-live="polite">
                {seatAnnouncement}
              </p>
              <div className="bus-map glass-panel">
                <div className="bus-windshield">
                  <span>TRANS COPACABANA</span>
                  <i aria-hidden="true" />
                </div>
                <div
                  ref={seatGridRef}
                  className={floor === 1 ? "seat-grid lower-deck" : "seat-grid upper-deck"}
                  role="group"
                  aria-label={`${t.floor} ${floor}`}
                >
                  {Array.from(
                    { length: floor === 1 ? 12 : 44 },
                    (_, i) => i + (floor === 1 ? 1 : 13),
                  ).map((n, i) => {
                    const status = seatStatus(n, from, to, date, time, cat, savedTickets);
                    const chosen = seats.includes(n);
                    const seatCatName = categories.find((c) => c.id === seatCategory(n))?.name;
                    return (
                      <Button
                        key={n}
                        variant="ghost"
                        aria-label={`${t.seat} ${n} · ${
                          status === "sold"
                            ? lang === "en"
                              ? "Sold"
                              : "Vendido"
                            : status === "occupied"
                              ? t.occupied
                              : status === "other-category"
                                ? seatCatName
                                : t.free
                        }`}
                        aria-pressed={chosen}
                        aria-disabled={status !== "available"}
                        title={
                          status === "sold"
                            ? lang === "en"
                              ? "Already sold"
                              : "Ya vendido"
                            : seatCatName
                        }
                        onClick={() => toggleSeat(n)}
                        onKeyDown={handleSeatKeyDown}
                        className={`seat ${
                          chosen
                            ? "chosen"
                            : status === "sold"
                              ? "taken sold"
                              : status === "occupied"
                                ? "taken"
                                : status === "other-category"
                                  ? "other-category"
                                  : "available"
                        } ${
                          floor === 1 && i % 3 === 2
                            ? "aisle-after"
                            : floor === 2 && i % 4 === 2
                              ? "aisle-after"
                              : ""
                        }`}
                      >
                        <Armchair aria-hidden="true" />
                        <span>{String(n).padStart(2, "0")}</span>
                      </Button>
                    );
                  })}
                </div>
                <div className="bus-back">
                  <Luggage size={14} aria-hidden="true" />
                  <span>WC</span>
                </div>
              </div>
              {seatFeedback && (
                <div className="travel-warning seat-feedback" role="alert">
                  <p>{seatFeedback.message}</p>
                  <div className="seat-feedback-actions">
                    {seatFeedback.switchTo && (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => selectCategory(seatFeedback.switchTo!)}
                      >
                        {lang === "en" ? "Switch to" : "Cambiar a"}{" "}
                        {categories.find((c) => c.id === seatFeedback.switchTo)?.name}
                      </Button>
                    )}
                    {seatFeedback.replaceSeats && (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => {
                          setSeats(seatFeedback.replaceSeats!);
                          setSeatFeedback(null);
                        }}
                      >
                        {lang === "en" ? "Use free seat" : "Usar asiento libre"}:{" "}
                        {seatFeedback.replaceSeats.join(", ")}
                      </Button>
                    )}
                  </div>
                </div>
              )}
              <div className="selection-summary">
                <span>
                  {category?.name} · {category?.degrees}°
                  <strong>
                    {t.seat}: {seats.join(", ") || "—"}{" "}
                    <small>
                      ({seats.length}/{count})
                    </small>
                  </strong>
                </span>
                <span>
                  {t.total}
                  <strong>Bs. {money(total)}</strong>
                </span>
              </div>
              <p className="demo-note">
                {lang === "en"
                  ? "Choose seats in your selected category. Sample availability."
                  : "Elige asientos de tu categoría. Disponibilidad de muestra."}
              </p>
              <Next disabled={!seatValidation.ok} onClick={() => go(4)}>
                {t.next}
              </Next>
            </>
          )}

          {step === 4 && (
            <>
              <div className="payment-amount">
                <span>{t.total}</span>
                <h2>
                  <small>Bs.</small> {money(total)}
                </h2>
                <span>
                  {count} {t.passengers.toLowerCase()} · {category?.name}
                </span>
              </div>
              <section className="qr-payment glass-panel">
                <div className="qr-icon">
                  <QrCode size={88} strokeWidth={1} aria-hidden="true" />
                  <span className="qr-lock" aria-hidden="true">
                    <Clock3 size={20} />
                  </span>
                </div>
                <strong>{t.qrPending}</strong>
                <p>{t.payNotice}</p>
                <Button asChild className="primary-action">
                  <a href={wa("76768202")} target="_blank" rel="noopener noreferrer">
                    <span>{t.requestQR}</span>
                    <ArrowUpRight />
                  </a>
                </Button>
              </section>
              <p className="bank-title">
                <ShieldCheck size={15} aria-hidden="true" />
                {t.bankNote}
              </p>
              <div className="bank-logos">
                <span className="bank-bcp">BCP</span>
                <span className="bank-bnb">BNB</span>
                <span className="bank-sol">BancoSol</span>
                <span className="bank-union">Banco Unión</span>
              </div>
              <Next onClick={() => go(5)}>{t.proofNext}</Next>
              <p className="demo-note">{t.demo}</p>
            </>
          )}

          {step === 5 && (
            <>
              <div className="proof-form">
                {passengers.map((p, i) => (
                  <fieldset key={i} className="passenger-fields glass-panel">
                    <legend>
                      {t.passengers} {i + 1} · {t.seat} {seats[i]}
                    </legend>
                    <label>
                      {t.name}
                      <input
                        aria-label={`${t.name} ${i + 1}`}
                        value={p.name}
                        onChange={(e) => update(i, "name", e.target.value)}
                        autoComplete="name"
                      />
                    </label>
                    <div className="document-fields">
                      <label>
                        {t.doc}
                        <select value={p.kind} onChange={(e) => update(i, "kind", e.target.value)}>
                          <option>C.I.</option>
                          <option>Pasaporte</option>
                        </select>
                      </label>
                      <label>
                        {t.number}
                        <input
                          aria-label={`${t.number} ${i + 1}`}
                          value={p.document}
                          onChange={(e) => update(i, "document", e.target.value)}
                        />
                      </label>
                      {p.kind === "C.I." && (
                        <label>
                          Ext.
                          <select
                            value={p.extension}
                            onChange={(e) => update(i, "extension", e.target.value)}
                          >
                            {["LP", "CB", "SC", "OR", "PT", "CH", "TJ", "BE", "PD"].map((x) => (
                              <option key={x}>{x}</option>
                            ))}
                          </select>
                        </label>
                      )}
                    </div>
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={p.minor}
                        onChange={(e) => update(i, "minor", e.target.checked)}
                      />
                      {t.minor}
                    </label>
                    {p.minor && <p className="travel-warning">{t.minorNote}</p>}
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={p.senior}
                        onChange={(e) => update(i, "senior", e.target.checked)}
                      />
                      {t.senior}
                    </label>
                  </fieldset>
                ))}
                <label className="phone-field">
                  {t.phone}
                  <input
                    aria-label={t.phone}
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                    placeholder="70000000"
                  />
                </label>
                <label className="proof-upload glass-panel">
                  {proof ? (
                    <img src={proof.url} alt="Comprobante de pago" />
                  ) : (
                    <Upload size={28} aria-hidden="true" />
                  )}
                  <strong>{proof ? t.replace : t.upload}</strong>
                  <span>{proof?.name ?? t.uploadNote}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => upload(e.target.files?.[0])}
                  />
                </label>
                {error && (
                  <p role="alert" className="travel-warning">
                    {error}
                  </p>
                )}
                <p className="proof-notice">
                  <AlertCircle size={16} aria-hidden="true" />
                  {t.proofNotice}
                </p>
                <div className="whatsapp-contacts">
                  {["76768202", "76766876"].map((n) => (
                    <Button asChild variant="ghost" key={n}>
                      <a href={wa(n)} target="_blank" rel="noopener noreferrer">
                        <MessageCircle />
                        <span>
                          {t.whatsapp}
                          <strong>{n}</strong>
                        </span>
                        <ArrowUpRight />
                      </a>
                    </Button>
                  ))}
                </div>
                <div className="selection-summary">
                  <span>{t.total}</span>
                  <strong>Bs. {money(total)}</strong>
                </div>
                <Next disabled={!valid || !proof} onClick={() => go(6)}>
                  {t.next}
                </Next>
              </div>
            </>
          )}

          {step === 6 && (
            <>
              <div className="review-status glass-panel">
                <span className="review-clock" aria-hidden="true">
                  <Clock3 />
                </span>
                <h2>{t.review}</h2>
                <p>{t.reviewNote}</p>
              </div>
              <div className="review-checks">
                <div>
                  <Check aria-hidden="true" />
                  {t.ready}
                </div>
                <div>
                  <Check aria-hidden="true" />
                  {t.localProof}
                </div>
                <div className="pending">
                  <Clock3 aria-hidden="true" />
                  {t.review}
                </div>
              </div>
              <div className="review-data glass-panel">
                <div>
                  <span>{t.departure}</span>
                  <strong>
                    {from} → {to}
                  </strong>
                </div>
                <div>
                  <span>{t.date}</span>
                  <strong>
                    {dayDate(date, lang)} · {time}
                  </strong>
                </div>
                <div>
                  <span>{t.seat}</span>
                  <strong>
                    {category?.name} · {seats.join(", ")}
                  </strong>
                </div>
                {passengers.map((p, i) => (
                  <div key={i}>
                    <span>
                      {t.passengers} {i + 1}
                    </span>
                    <strong className="break-words">{p.name}</strong>
                  </div>
                ))}
                <div>
                  <span>{t.total}</span>
                  <strong>Bs. {money(total)}</strong>
                </div>
              </div>
              <Button asChild className="primary-action">
                <a href={wa("76768202")} target="_blank" rel="noopener noreferrer">
                  <span>{t.whatsapp}</span>
                  <MessageCircle />
                </a>
              </Button>
              <Next onClick={confirmTicket}>{t.reviewDemo}</Next>
            </>
          )}

          {step === 7 && (
            <>
              <div className="digital-ticket" id="digital-ticket">
                <div className="ticket-heading">
                  <BrandBadge />
                  <span>
                    <strong>Trans Copacabana 1 MEM</strong>
                    <small>BOLETO DIGITAL · {code}</small>
                  </span>
                </div>
                <div className="ticket-route">
                  <div>
                    <span>{t.from}</span>
                    <h2>{from}</h2>
                  </div>
                  <ArrowRight aria-hidden="true" />
                  <div>
                    <span>{t.to}</span>
                    <h2>{to}</h2>
                  </div>
                </div>
                <div className="ticket-data">
                  <div>
                    <span>{t.date}</span>
                    <strong>{dayDate(date, lang)}</strong>
                  </div>
                  <div>
                    <span>{t.departure}</span>
                    <strong>{time}</strong>
                  </div>
                  <div>
                    <span>Bus</span>
                    <strong>{category?.name}</strong>
                  </div>
                  <div>
                    <span>{t.seat}</span>
                    <strong>{seats.join(", ")}</strong>
                  </div>
                  {passengers.map((p, i) => (
                    <div className="ticket-passenger" key={i}>
                      <span>
                        {t.passengers} {i + 1}
                      </span>
                      <strong className="break-words">{p.name}</strong>
                      <small>
                        {p.kind} {p.document} {p.kind === "C.I." ? p.extension : ""}
                      </small>
                    </div>
                  ))}
                  <div>
                    <span>{t.total}</span>
                    <strong>Bs. {money(total)}</strong>
                  </div>
                </div>
                <div className="ticket-perforation" aria-hidden="true">
                  <i />
                  <span />
                  <i />
                </div>
                <div className="ticket-qr">
                  <QRCodeSVG
                    value={JSON.stringify({
                      type: "DEMO_NOT_VALID_FOR_TRAVEL",
                      code,
                      from,
                      to,
                      date,
                      time,
                      seats,
                      total,
                    })}
                    size={180}
                    marginSize={4}
                    aria-label="QR del boleto de muestra"
                  />
                  <strong>{code}</strong>
                  <p>{t.sample}</p>
                </div>
                <div className="ticket-foot">
                  <Clock3 size={16} aria-hidden="true" />
                  {t.early}
                </div>
              </div>
              <div className="ticket-actions">
                <Button onClick={download}>
                  <Download />
                  {t.download}
                </Button>
                <Button variant="ghost" onClick={() => window.print()}>
                  <Printer />
                  {t.print}
                </Button>
              </div>
              <Button variant="ghost" className="new-booking" onClick={reset}>
                <RotateCcw />
                {t.again}
              </Button>
            </>
          )}

          {step === 8 && (
            <>
              <div className="saved-tickets">
                {savedTickets.length === 0 && (
                  <p className="demo-note">
                    {lang === "en"
                      ? "No tickets yet. Complete a booking to see it here."
                      : "Aún no tienes boletos. Completa una reserva para verla aquí."}
                  </p>
                )}
                {savedTickets.map((tk) => (
                  <article key={tk.code} className="saved-ticket glass-panel">
                    <div className="saved-ticket-head">
                      <BrandBadge />
                      <span>
                        <strong>
                          {tk.from} → {tk.to}
                        </strong>
                        <small>{tk.code}</small>
                      </span>
                      <span className="ticket-status">
                        <Clock3 size={12} aria-hidden="true" />
                        {tk.status}
                      </span>
                    </div>
                    <div className="saved-ticket-data">
                      <span>
                        {dayDate(tk.date, lang)} · {tk.time}
                      </span>
                      <span>
                        {tk.category} · {t.seat} {tk.seats.join(", ")}
                      </span>
                      <span className="break-words">
                        {tk.passengers.map((p) => p.name).join(", ")}
                      </span>
                      <strong>Bs. {money(tk.total)}</strong>
                    </div>
                    <div className="ticket-actions">
                      <Button onClick={() => viewTicket(tk)}>
                        <Ticket size={15} />
                        {lang === "en" ? "View" : "Ver"}
                      </Button>
                      <Button variant="ghost" onClick={() => downloadTicket(tk)}>
                        <Download size={15} />
                        {t.download}
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          viewTicket(tk);
                          setTimeout(() => window.print(), 400);
                        }}
                      >
                        <Printer size={15} />
                        {t.print}
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
              <Button variant="ghost" className="new-booking" onClick={reset}>
                <RotateCcw />
                {t.again}
              </Button>
            </>
          )}

          <p className="demo-note">{t.demo}</p>
          {notice && (
            <p role="status" aria-live="polite" className="travel-warning">
              {notice}
            </p>
          )}
        </main>
      )}

      <VoiceAssistant lang={lang} onCommand={onVoiceCommand} />
      <GuideBot
        bookingContext={{
          from,
          to,
          date,
          today,
          time,
          cat,
          count,
          seats,
          step,
          savedTickets,
          lang,
        }}
        open={guideOpen}
        onOpenChange={setGuideOpen}
        onApplyAction={handleBotAction}
      />
      <BottomNav
        lang={lang}
        active={guideOpen ? "guide" : step === 7 || step === 8 ? "ticket" : "home"}
        onHome={() => go(0)}
        onTicket={() => (hasTicket ? go(7) : savedTickets.length ? go(8) : setNotice(t.noTicket))}
        onGuide={() => setGuideOpen(true)}
      />

      {detailCity &&
        (() => {
          const g = BOLIVIA_DEPARTMENTS.find((x) => x.city === detailCity);
          const img = CITY_IMAGES[detailCity];
          return g && img ? (
            <CityDetail
              guide={g}
              cityImage={img}
              attractionImages={attractionImages}
              selected={to === detailCity}
              onClose={() => setDetailCity(null)}
              onSelect={() => {
                setTo(detailCity);
                setSeats([]);
                setDetailCity(null);
              }}
            />
          ) : null;
        })()}

      {step < 0 && notice && (
        <p className="welcome-notice" role="status" aria-live="polite">
          {notice}
        </p>
      )}
    </BookingShell>
  );
}
