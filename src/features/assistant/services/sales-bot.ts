/**
 * Deterministic, zero-AI sales, availability, and Bolivian tourism/partner concierge engine.
 *
 * Capabilities:
 * - Combines origin + destination across all 9 departments of Bolivia
 * - Computes live fares, schedules, durations, and available seats (excluding sold tickets)
 * - Recommends partner hotels, hostals, local gastronomy/businesses, and emergency numbers
 * - Emits direct UI actions (`BotAction`) so users can book or inspect a department in 1 tap
 */

import {
  ARRIVAL_MINUTES,
  CITIES,
  DEPARTURE_TIMES,
  MAX_PASSENGERS,
  SENIOR_DISCOUNT,
  TERMINALS,
  arrivalTime,
  availabilitySummary,
  categories,
  departureFare,
  fareTotal,
  pickBestSeats,
  routeDurationHours,
  type Category,
  type SoldTicketRecord,
} from "@/features/booking/services/booking-engine";
import {
  buildRichTourismReply,
  extractBudget,
  findDepartmentGuide,
} from "@/features/tourism/data/bolivia-directory";
import type { Lang } from "@/core/i18n/speech";

export type BotBookingContext = {
  from: string;
  to: string;
  date: string;
  today: string;
  time: string;
  cat: Category;
  count: number;
  seats: number[];
  step: number;
  savedTickets: SoldTicketRecord[];
  lang: Lang;
};

export type BotAction =
  | {
      type: "apply_booking";
      label: string;
      from?: string;
      to?: string;
      date?: string;
      time?: string;
      cat?: Category;
      count?: number;
      seats?: number[];
      seniorCount?: number;
      targetStep: number;
    }
  | {
      type: "open_tickets";
      label: string;
    }
  | {
      type: "open_city_detail";
      label: string;
      city: string;
    };

export type BotResponse = {
  text: string;
  actions: BotAction[];
};

const CITY_PATTERNS: { city: string; patterns: RegExp[] }[] = [
  { city: "La Paz", patterns: [/\bla paz\b/i, /\blpz\b/i, /\bel alto\b/i] },
  { city: "Cochabamba", patterns: [/\bcochabamba\b/i, /\bcbba\b/i, /\bcocha\b/i] },
  { city: "Santa Cruz", patterns: [/\bsanta cruz\b/i, /\bscz\b/i] },
  { city: "Sucre", patterns: [/\bsucre\b/i, /\bchuquisaca\b/i] },
  { city: "Potosí", patterns: [/\bpotosi\b/i, /\buyuni\b/i] },
  { city: "Oruro", patterns: [/\boruro\b/i] },
  { city: "Tarija", patterns: [/\btarija\b/i] },
  { city: "Trinidad", patterns: [/\btrinidad\b/i, /\bbeni\b/i] },
  { city: "Cobija", patterns: [/\bcobija\b/i, /\bpando\b/i] },
];

function foldAccents(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function normalizeCityMatches(text: string): { city: string; index: number }[] {
  const hits: { city: string; index: number }[] = [];
  for (const entry of CITY_PATTERNS) {
    let bestIndex = -1;
    for (const p of entry.patterns) {
      const m = p.exec(text);
      if (m && (bestIndex === -1 || m.index < bestIndex)) {
        bestIndex = m.index;
      }
    }
    if (bestIndex !== -1) hits.push({ city: entry.city, index: bestIndex });
  }
  return hits.sort((a, b) => a.index - b.index);
}

function addDaysIso(baseIso: string, days: number): string {
  const base = baseIso ? new Date(`${baseIso}T12:00:00`) : new Date();
  base.setDate(base.getDate() + days);
  return `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, "0")}-${String(base.getDate()).padStart(2, "0")}`;
}

function parseDate(
  text: string,
  today: string,
  fallback: string,
): { date: string; explicit: boolean } {
  const iso = text.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
  if (iso?.[1]) {
    return { date: iso[1] >= today ? iso[1] : today, explicit: true };
  }
  if (/\bpasado\s+manana\b/i.test(text)) {
    return { date: addDaysIso(today, 2), explicit: true };
  }
  if (/\bmanana\b/i.test(text) && !/\bpor la manana\b|\ben la manana\b/i.test(text)) {
    return { date: addDaysIso(today, 1), explicit: true };
  }
  if (/\bhoy\b|\btoday\b/i.test(text)) {
    return { date: today, explicit: true };
  }
  return { date: fallback || today, explicit: false };
}

function parseTime(text: string): { time?: string; period?: "day" | "night" } {
  if (/\b0?7[:.]?30\b|\b7\s*y\s*media\b|\bmanana temprano\b/i.test(text)) {
    return { time: "07:30", period: "day" };
  }
  if (/\b16[:.]?00\b|\b4\s*(?:de la\s*)?tarde\b/i.test(text)) {
    return { time: "16:00", period: "day" };
  }
  if (/\b20[:.]?30\b|\b8\s*y\s*media\b/i.test(text)) {
    return { time: "20:30", period: "night" };
  }
  if (/\b22[:.]?30\b|\b10\s*y\s*media\b|\bultima\s*salida\b/i.test(text)) {
    return { time: "22:30", period: "night" };
  }
  if (/\bde dia\b|\bpor la manana\b|\btarde\b|\bday\b/i.test(text)) {
    return { period: "day" };
  }
  if (/\bde noche\b|\bnocturn[oa]\b|\bnoche\b|\bnight\b/i.test(text)) {
    return { period: "night" };
  }
  return {};
}

function parseCategory(text: string): Category | undefined {
  if (/\bleito\b|\bsuite\b|\b180\b|\bpiso\s*1\b|\bprimer piso\b/i.test(text)) return "leito";
  if (/\bsemi\s*-?\s*cama\b|\bsemi\b|\b140\b|\beconomic[oa]\b|\bbarat[oa]\b/i.test(text)) {
    return "semi";
  }
  if (/\bcama\b|\b160\b/i.test(text)) return "cama";
  return undefined;
}

function parsePassengerCount(text: string, fallback: number): { count: number; explicit: boolean } {
  const m = text.match(
    /\b([1-6])\s*(pasajes?|boletos?|asientos?|personas?|pasajeros?|tickets?|seats?|leito|suite|cama|semi(?:\s*-?\s*cama)?)\b/i,
  );
  if (m?.[1]) {
    return { count: Math.max(1, Math.min(MAX_PASSENGERS, Number(m[1]))), explicit: true };
  }
  const leadM = text.match(/^\s*([1-6])\s+(?:a|para|de)\b/i);
  if (leadM?.[1]) {
    return { count: Math.max(1, Math.min(MAX_PASSENGERS, Number(leadM[1]))), explicit: true };
  }
  const forM = text.match(/\bpara\s*([1-6])\b/i);
  if (forM?.[1]) {
    return { count: Math.max(1, Math.min(MAX_PASSENGERS, Number(forM[1]))), explicit: true };
  }
  return { count: fallback, explicit: false };
}

function formatShortDate(iso: string, lang: Lang): string {
  if (!iso) return "—";
  return new Date(`${iso}T12:00:00`).toLocaleDateString(lang === "en" ? "en-GB" : "es-BO", {
    day: "numeric",
    month: "short",
  });
}

function categoryName(cat: Category): string {
  return categories.find((c) => c.id === cat)?.name ?? cat;
}

/** Evaluates a user chat query against live app booking state and the 9-department directory. */
export function buildSalesBotReply(raw: string, ctx: BotBookingContext): BotResponse {
  const text = raw.trim();
  const lower = foldAccents(text);
  const isEn = ctx.lang === "en";

  if (!text) {
    return {
      text: isEn
        ? "Ask me about routes across all 9 departments, schedules, live seat availability, hotels, local businesses, or emergency numbers."
        : "Pregúntame por rutas entre los 9 departamentos, horarios, disponibilidad real, hoteles, comercios aliados o números de emergencia.",
      actions: [],
    };
  }

  // 1. Saved tickets inquiry
  if (/\bmis?\s*boletos?\b|\bmy\s*tickets?\b|\bestado\b|\bdescargar\b|\bimprimir\b/i.test(lower)) {
    if (ctx.savedTickets.length === 0) {
      return {
        text: isEn
          ? "You don't have saved sample tickets yet. Tell me a route (e.g. “2 Leito seats La Paz to Beni tomorrow”) and I can prepare it."
          : "Aún no tienes boletos guardados en este dispositivo. Dime una ruta (ej.: “2 Leito a Beni mañana”) y te la preparo al instante.",
        actions: [
          { type: "apply_booking", label: isEn ? "Start booking" : "Ir a reservar", targetStep: 0 },
        ],
      };
    }
    const latest = ctx.savedTickets[ctx.savedTickets.length - 1]!;
    return {
      text: isEn
        ? `You have ${ctx.savedTickets.length} saved sample ticket(s). Latest: ${latest.code} (${latest.from} → ${latest.to}, ${latest.date} · ${latest.time}, seats ${latest.seats.join(", ")}).`
        : `Tienes ${ctx.savedTickets.length} boleto(s) guardado(s). El más reciente es ${latest.code} (${latest.from} → ${latest.to}, ${latest.date} · ${latest.time}, asientos ${latest.seats.join(", ")}).`,
      actions: [{ type: "open_tickets", label: isEn ? "Open my tickets" : "Ver mis boletos" }],
    };
  }

  // 2. Seat conflict / already-sold inquiry
  if (/\bse vendio\b|\bya vendido\b|\bdoble\b|\bconflicto\b|\bno puedo elegir\b/i.test(lower)) {
    const sum = availabilitySummary(ctx.from, ctx.to, ctx.date, ctx.time, ctx.savedTickets);
    const currentPool = sum[ctx.cat].seats;
    const suggested = pickBestSeats(currentPool, ctx.count);
    return {
      text:
        (isEn
          ? `If a seat is already sold or taken for ${ctx.from} → ${ctx.to} (${ctx.time}), the app blocks double-booking automatically. `
          : `Si un asiento ya se vendió u ocupó para ${ctx.from} → ${ctx.to} (${ctx.time}), la app bloquea la doble venta automáticamente. `) +
        (suggested.length > 0
          ? isEn
            ? `${categoryName(ctx.cat)} still has ${currentPool.length} free seat(s). I can assign ${suggested.join(", ")}.`
            : `En ${categoryName(ctx.cat)} quedan ${currentPool.length} libre(s). Puedo apartarte ${suggested.join(", ")}.`
          : isEn
            ? `${categoryName(ctx.cat)} is sold out for ${ctx.time}.`
            : `${categoryName(ctx.cat)} está agotado para las ${ctx.time}.`),
      actions:
        suggested.length > 0
          ? [
              {
                type: "apply_booking",
                label: isEn
                  ? `Select free seat(s) ${suggested.join(", ")}`
                  : `Apartar asiento(s) ${suggested.join(", ")}`,
                seats: suggested,
                targetStep: 3,
              },
            ]
          : [
              {
                type: "apply_booking",
                label: isEn ? "Check other departures" : "Ver otros horarios",
                targetStep: 1,
              },
            ],
    };
  }

  // Parse route, date, time, category, and passengers
  const cityHits = normalizeCityMatches(lower);
  let from = ctx.from;
  let to = ctx.to;
  let routeExplicit = false;

  if (cityHits.length >= 2) {
    from = cityHits[0]!.city;
    to = cityHits[1]!.city;
    routeExplicit = true;
  } else if (cityHits.length === 1) {
    const mentioned = cityHits[0]!.city;
    if (/\b(desde|saliendo de|salgo de|from)\b/i.test(lower) && mentioned !== to) {
      from = mentioned;
    } else {
      to = mentioned;
      if (from === to) {
        from = CITIES.find((c) => c !== to) ?? "La Paz";
      }
    }
    routeExplicit = true;
  }

  if (from === to) {
    to = CITIES.find((c) => c !== from) ?? "Cochabamba";
  }

  const { date, explicit: dateExplicit } = parseDate(lower, ctx.today, ctx.date);
  const { time: parsedTime, period } = parseTime(lower);
  const parsedCat = parseCategory(lower);
  const { count, explicit: countExplicit } = parsePassengerCount(lower, ctx.count);
  const seniorMentioned =
    /\badulto mayor\b|\btercera edad\b|\bsenior\b|\babuel[oa]\b|\bdescuento\b/i.test(lower);
  const minorMentioned = /\bmenor\b|\bnin[oa]\b|\bhij[oa]\b|\bdefensoria\b|\bpermiso\b/i.test(
    lower,
  );
  const luggageMentioned = /\bequipaje\b|\bmaleta\b|\bvalija\b|\bpeso\b|\bluggage\b/i.test(lower);
  const paymentMentioned = /\bqr\b|\bpago\b|\bpagar\b|\bwhatsapp\b|\bcomprobante\b|\bbanco\b/i.test(
    lower,
  );
  const fleetMentioned =
    /\btipos?\s*de\s*bus\b|\bclases?\b|\bcategorias?\b|\bdiferencia\b|\bpiso\s*1\b|\bpiso\s*2\b|\bmarcopolo\b|\bsemi\s*cama\b|\bleito\b|\bcama\b/i.test(
      lower,
    ) && !/\bcomprar\b|\bpasaje\b|\breservar\b|\bquiero\b|\bapartar\b|\bvender\b/i.test(lower);

  const directoryIntent =
    /\bturist|\blugares\b|\bvisitar\b|\bcomida\b|\bcomer\b|\bhospedaje\b|\bhotel|\bhostal|\balojamiento|\bdormir|\brestaurante|\bnegocio|\bcomercio|\bpublicidad|\bemergencia|\bpolicia|\bambulancia|\bbombero|\bhospital|\bdireccion|\bterminal\b|\bguia\b|\bpresupuesto\b/i.test(
      lower,
    ) ||
    (Boolean(findDepartmentGuide(text)) && Boolean(extractBudget(text)));

  // 3. Tourism, Hotels, Local Businesses & Emergencies Directory Mode
  if (
    directoryIntent &&
    !/\bcomprar\b|\bpasaje\b|\breservar\b|\bapartar\b|\bvender\b/i.test(lower)
  ) {
    const targetCity = cityHits[0]?.city ?? to;
    const fareHint = departureFare(from, targetCity, parsedTime ?? ctx.time, parsedCat ?? ctx.cat);
    const guideText = buildRichTourismReply(
      cityHits.length > 0 ? text : `${targetCity} ${text}`,
      fareHint,
    );
    return {
      text: guideText,
      actions: [
        {
          type: "open_city_detail",
          label: isEn
            ? `Explore ${targetCity} directory`
            : `Ver ficha, hoteles y emergencias de ${targetCity}`,
          city: targetCity,
        },
        {
          type: "apply_booking",
          label: isEn ? `Book trip to ${targetCity}` : `Reservar pasaje a ${targetCity}`,
          from,
          to: targetCity,
          date,
          targetStep: 1,
        },
      ],
    };
  }

  // 4. Policy & Rules (Minors, Luggage, Payment/Receipt)
  if (minorMentioned || luggageMentioned || paymentMentioned) {
    const notes: string[] = [];
    if (minorMentioned) {
      notes.push(
        isEn
          ? "Minors: if not travelling with both parents, they must carry a travel permit from the Defensoría de la Niñez y Adolescencia (156) plus their ID."
          : "Menores de edad: si no viaja con ambos padres, es obligatorio presentar el permiso de viaje de la Defensoría de la Niñez y Adolescencia (línea 156) junto con su documento.",
      );
    }
    if (luggageMentioned) {
      notes.push(
        isEn
          ? "Luggage: label your bags, keep the claim tag, and never pack hazardous items. Confirm excess weight rules with the ticket office."
          : "Equipaje: identifica tu maleta, conserva tu ticket de despacho y no lleves materiales peligrosos. Confirma peso permitido y exceso en boletería.",
      );
    }
    if (paymentMentioned) {
      notes.push(
        isEn
          ? "Payment receipt: this demo does not charge online. After choosing seats, use “Send payment receipt” and attach your transfer screenshot in WhatsApp (76768202 / 76766876)."
          : "Comprobante de pago: esta app es demostración y aún no cobra en línea. Tras elegir asiento, usa el botón “Enviar comprobante de pago” y adjunta tu captura en WhatsApp (76768202 / 76766876).",
      );
    }
    notes.push(
      isEn
        ? `Remember to arrive ${ARRIVAL_MINUTES} minutes before departure.`
        : `Recuerda presentarte ${ARRIVAL_MINUTES} minutos antes de la salida.`,
    );
    return {
      text: notes.join("\n\n"),
      actions: [
        {
          type: "apply_booking",
          label: isEn ? `Continue booking (${from} → ${to})` : `Seguir reserva (${from} → ${to})`,
          from,
          to,
          date,
          targetStep: ctx.step >= 0 && ctx.step <= 5 ? ctx.step : 1,
        },
      ],
    };
  }

  const chosenTime =
    parsedTime ?? (period === "day" ? "07:30" : period === "night" ? "20:30" : ctx.time || "20:30");
  const chosenCat = parsedCat ?? ctx.cat;
  const seniors = seniorMentioned ? 1 : 0;

  // 5. Fleet / Bus Types Comparison
  if (fleetMentioned && !routeExplicit && !countExplicit && !parsedTime) {
    const sum = availabilitySummary(from, to, date, chosenTime, ctx.savedTickets);
    const lines = [
      isEn
        ? `Bus types on Marcopolo Paradiso Double Decker (${from} → ${to}, ${formatShortDate(date, ctx.lang)} · ${chosenTime}):`
        : `Tipos de bus en Marcopolo Paradiso Doble Piso (${from} → ${to}, ${formatShortDate(date, ctx.lang)} · ${chosenTime}):`,
      ...categories.map((c) => {
        const info = sum[c.id];
        return `• ${c.name} (${c.degrees}° · ${c.layout} · Piso ${c.floor}): Bs. ${info.fare} — ${
          info.count > 0
            ? isEn
              ? `${info.count} free`
              : `${info.count} asientos libres`
            : isEn
              ? "Sold out"
              : "Agotado"
        }. ${c.tagline}.`;
      }),
    ];
    const actions: BotAction[] = categories
      .filter((c) => sum[c.id].count >= count)
      .map((c) => ({
        type: "apply_booking",
        label: isEn ? `Choose ${c.name}` : `Elegir ${c.name} (Bs. ${sum[c.id].fare})`,
        from,
        to,
        date,
        time: chosenTime,
        cat: c.id,
        count,
        targetStep: 2,
      }));
    return { text: lines.join("\n"), actions };
  }

  // 6. Full Route + Schedule + Live Availability + Direct Sales Engine
  const duration = routeDurationHours(from, to);
  const candidateTimes = parsedTime
    ? [parsedTime]
    : period === "day"
      ? ["07:30", "16:00"]
      : period === "night"
        ? ["20:30", "22:30"]
        : [...DEPARTURE_TIMES];

  const scheduleRows = candidateTimes.map((tm) => {
    const sum = availabilitySummary(from, to, date, tm, ctx.savedTickets);
    return { time: tm, arrival: arrivalTime(tm, duration), sum };
  });

  const bestWithCat =
    scheduleRows.find((r) => r.time === chosenTime && r.sum[chosenCat].count >= count) ??
    scheduleRows.find((r) => r.sum[chosenCat].count >= count);

  const bestRow = bestWithCat ?? scheduleRows.find((r) => r.sum.total >= count) ?? scheduleRows[0]!;

  let activeCat: Category = chosenCat;
  let switchedClassNote = "";
  if (bestRow.sum[activeCat].count < count) {
    const alt = (["leito", "cama", "semi"] as Category[]).find(
      (id) => bestRow.sum[id].count >= count,
    );
    if (alt) {
      switchedClassNote = isEn
        ? `(${categoryName(chosenCat)} has fewer than ${count} seat(s) left at ${bestRow.time}; ${categoryName(alt)} is available.) `
        : `(En ${categoryName(chosenCat)} no quedan ${count} libre(s) a las ${bestRow.time}; te propongo ${categoryName(alt)}.) `;
      activeCat = alt;
    }
  }

  const freeSeats = bestRow.sum[activeCat].seats;
  const suggestedSeats = pickBestSeats(freeSeats, count);
  const unitFare = bestRow.sum[activeCat].fare;
  const totalBs = fareTotal(unitFare, count, seniors);
  const seniorNote = seniorMentioned
    ? isEn
      ? `Includes ${SENIOR_DISCOUNT * 100}% senior discount on 1 passenger (total Bs. ${totalBs}). `
      : `Incluye ${SENIOR_DISCOUNT * 100}% de descuento adulto mayor en 1 pasajero (total Bs. ${totalBs}). `
    : "";

  const headerLine = isEn
    ? `${from} (${TERMINALS[from] ?? "Terminal"}) → ${to} (${TERMINALS[to] ?? "Terminal"}) · ${formatShortDate(date, ctx.lang)} (~${duration}h 30m)`
    : `${from} (${TERMINALS[from] ?? "Terminal"}) → ${to} (${TERMINALS[to] ?? "Terminal"}) · ${formatShortDate(date, ctx.lang)} (~${duration} h 30 min)`;

  const scheduleText = scheduleRows
    .map(
      (r) =>
        `• ${r.time} → ${r.arrival} | Leito: ${r.sum.leito.count} (Bs. ${r.sum.leito.fare}) · Cama: ${r.sum.cama.count} (Bs. ${r.sum.cama.fare}) · Semi: ${r.sum.semi.count} (Bs. ${r.sum.semi.fare})`,
    )
    .join("\n");

  const recommendation =
    suggestedSeats.length > 0
      ? isEn
        ? `\n\nBest option: ${bestRow.time} in ${categoryName(activeCat)} (${count} seat${count > 1 ? "s" : ""}: ${suggestedSeats.join(", ")}) — Total Bs. ${totalBs}. ${switchedClassNote}${seniorNote}Arrive ${ARRIVAL_MINUTES} min early (demo mode).`
        : `\n\nMejor opción para ti: salida ${bestRow.time} en ${categoryName(activeCat)} (${count} asiento${count > 1 ? "s" : ""}: ${suggestedSeats.join(", ")}) — Total Bs. ${totalBs}. ${switchedClassNote}${seniorNote}Recuerda llegar ${ARRIVAL_MINUTES} min antes (vista demostrativa).`
      : isEn
        ? `\n\nNo departure has ${count} contiguous free seats in that filter right now.`
        : `\n\nNo hay ${count} asientos libres en esa combinación ahora mismo. Prueba otra fecha o menos pasajeros.`;

  const actions: BotAction[] = [];
  if (suggestedSeats.length > 0) {
    const wantsFastCheckout =
      (/\bcomprar\b|\breservar\b|\bapartar\b|\bvender\b|\bquiero\b|\bbuy\b|\bbook\b/i.test(lower) ||
        (countExplicit && (routeExplicit || Boolean(parsedCat)))) &&
      (routeExplicit || dateExplicit || Boolean(parsedTime) || Boolean(parsedCat) || countExplicit);

    if (wantsFastCheckout) {
      actions.push({
        type: "apply_booking",
        label: isEn
          ? `Hold ${suggestedSeats.join(", ")} · Bs. ${totalBs}`
          : `Apartar ${suggestedSeats.join(", ")} (Bs. ${totalBs})`,
        from,
        to,
        date,
        time: bestRow.time,
        cat: activeCat,
        count,
        seats: suggestedSeats,
        seniorCount: seniors,
        targetStep: 4,
      });
    }

    actions.push({
      type: "apply_booking",
      label: isEn
        ? `Pick seats (${bestRow.time} · ${categoryName(activeCat)})`
        : `Elegir asientos (${bestRow.time} · ${categoryName(activeCat)})`,
      from,
      to,
      date,
      time: bestRow.time,
      cat: activeCat,
      count,
      seniorCount: seniors,
      targetStep: 3,
    });
  }

  actions.push({
    type: "open_city_detail",
    label: isEn ? `Hotels & emergencies in ${to}` : `Hoteles y emergencias en ${to}`,
    city: to,
  });

  return {
    text: `${headerLine}\n\n${scheduleText}${recommendation}`,
    actions,
  };
}
