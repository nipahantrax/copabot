/**
 * Core browser-safe booking engine shared across all 8 booking screens,
 * unit tests, and the offline virtual ticket agent.
 *
 * All fares, travel durations, seat allocations, and local double-booking
 * guards derive from this single source of truth.
 */

export const ARRIVAL_MINUTES = 20;
export const SENIOR_DISCOUNT = 0.2;
export const MAX_PASSENGERS = 6;
export const DEPARTURE_TIMES = ["07:30", "16:00", "20:30", "22:30"] as const;

export const CITIES = [
  "La Paz",
  "Cochabamba",
  "Santa Cruz",
  "Sucre",
  "Potosí",
  "Oruro",
  "Tarija",
  "Trinidad",
  "Cobija",
] as const;

export const TERMINALS: Record<string, string> = {
  "La Paz": "Terminal Central",
  Cochabamba: "Terminal de Buses",
  "Santa Cruz": "Terminal Bimodal",
  Sucre: "Terminal de Buses",
  Potosí: "Nueva Terminal",
  Oruro: "Terminal Hernando Siles",
  Tarija: "Terminal de Buses",
  Trinidad: "Terminal de Trinidad",
  Cobija: "Terminal Interdepartamental",
};

export type Category = "semi" | "cama" | "leito";

export type CategoryMeta = {
  id: Category;
  name: string;
  degrees: number;
  extra: number;
  floor: number;
  layout: "2+1" | "2+2";
  seatRange: [number, number];
  tagline: string;
  perks: string[];
};

export const categories: CategoryMeta[] = [
  {
    id: "semi",
    name: "Semi Cama",
    degrees: 140,
    extra: 0,
    floor: 2,
    layout: "2+2",
    seatRange: [29, 56],
    tagline: "Económico y cómodo para rutas diurnas o nocturnas",
    perks: ["Reclinación 140°", "Fila 2+2 · Piso 2", "WiFi · USB · A/C"],
  },
  {
    id: "cama",
    name: "Cama",
    degrees: 160,
    extra: 30,
    floor: 2,
    layout: "2+2",
    seatRange: [13, 28],
    tagline: "Mayor espacio para piernas y descanso prolongado",
    perks: ["Reclinación 160°", "Apoya-piernas · Piso 2", "Frazada · USB · Snack"],
  },
  {
    id: "leito",
    name: "Leito / Cama Suite",
    degrees: 180,
    extra: 60,
    floor: 1,
    layout: "2+1",
    seatRange: [1, 12],
    tagline: "Cama total 180° en salón exclusivo de primer piso",
    perks: ["Cama total 180°", "Fila 2+1 · Piso 1", "Asiento ancho · Kit descanso"],
  },
];

export type SoldTicketRecord = {
  code: string;
  from: string;
  to: string;
  date: string;
  time: string;
  seats: number[];
};

export type SeatStatus = "available" | "occupied" | "sold" | "other-category";

/** Computes total fare applying the statutory 20% senior discount per eligible passenger. */
export function fareTotal(fare: number, passengers: number, seniors: number): number {
  const eligible = Math.max(0, Math.min(passengers, seniors));
  return (
    Math.round((fare * (passengers - eligible) + fare * eligible * (1 - SENIOR_DISCOUNT)) * 100) /
    100
  );
}

/** Maps a physical seat number (1-56) to its coach service class. */
export function seatCategory(seat: number): Category {
  return seat <= 12 ? "leito" : seat <= 28 ? "cama" : "semi";
}

/** Deterministic 32-bit FNV-style string hash used for demo schedules and occupancy seeds. */
export function hash(value: string): number {
  let result = 0;
  for (const character of value) result = (result * 31 + character.charCodeAt(0)) >>> 0;
  return result;
}

export function routeBaseFare(from: string, to: string): number {
  return 90 + (hash(from + to) % 45);
}

export function routeDurationHours(from: string, to: string): number {
  return 4 + (hash(from + to) % 14);
}

export function arrivalTime(departureTime: string, durationHours: number): string {
  const hour = Number(departureTime.slice(0, 2));
  return `${String((hour + durationHours) % 24).padStart(2, "0")}:00`;
}

export function departureFare(from: string, to: string, time: string, category: Category): number {
  const base = routeBaseFare(from, to);
  const timeIdx = Math.max(0, DEPARTURE_TIMES.indexOf(time as (typeof DEPARTURE_TIMES)[number]));
  const extra = categories.find((c) => c.id === category)?.extra ?? 0;
  return base + timeIdx * 5 + extra;
}

export function isOccupied(seat: number, date: string, time: string): boolean {
  return hash(`${date}${time}${seat}`) % 3 === 0;
}

export function isSeatSoldInTickets(
  seat: number,
  from: string,
  to: string,
  date: string,
  time: string,
  soldTickets: SoldTicketRecord[] = [],
): boolean {
  return soldTickets.some(
    (tk) =>
      tk.from === from &&
      tk.to === to &&
      tk.date === date &&
      tk.time === time &&
      tk.seats.includes(seat),
  );
}

export function seatStatus(
  seat: number,
  from: string,
  to: string,
  date: string,
  time: string,
  selectedCategory: Category,
  soldTickets: SoldTicketRecord[] = [],
): SeatStatus {
  if (isSeatSoldInTickets(seat, from, to, date, time, soldTickets)) return "sold";
  if (isOccupied(seat, date, time)) return "occupied";
  if (seatCategory(seat) !== selectedCategory) return "other-category";
  return "available";
}

export function seatsForCategory(category: Category): number[] {
  const meta = categories.find((c) => c.id === category);
  if (!meta) return [];
  const [start, end] = meta.seatRange;
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export function availableSeatsForCategory(
  from: string,
  to: string,
  date: string,
  time: string,
  category: Category,
  soldTickets: SoldTicketRecord[] = [],
): number[] {
  return seatsForCategory(category).filter(
    (seat) => seatStatus(seat, from, to, date, time, category, soldTickets) === "available",
  );
}

export function availabilitySummary(
  from: string,
  to: string,
  date: string,
  time: string,
  soldTickets: SoldTicketRecord[] = [],
) {
  const leito = availableSeatsForCategory(from, to, date, time, "leito", soldTickets);
  const cama = availableSeatsForCategory(from, to, date, time, "cama", soldTickets);
  const semi = availableSeatsForCategory(from, to, date, time, "semi", soldTickets);
  return {
    leito: { count: leito.length, seats: leito, fare: departureFare(from, to, time, "leito") },
    cama: { count: cama.length, seats: cama, fare: departureFare(from, to, time, "cama") },
    semi: { count: semi.length, seats: semi, fare: departureFare(from, to, time, "semi") },
    total: leito.length + cama.length + semi.length,
  };
}

/** Picks adjacent consecutive seats when available, falling back to earliest free seats. */
export function pickBestSeats(available: number[], count: number): number[] {
  if (count <= 0 || available.length < count) return [];
  if (count === 1) return [available[0]!];
  for (let i = 0; i <= available.length - count; i++) {
    let contiguous = true;
    for (let j = 1; j < count; j++) {
      if (available[i + j] !== available[i]! + j) {
        contiguous = false;
        break;
      }
    }
    if (contiguous) return available.slice(i, i + count);
  }
  return available.slice(0, count);
}

/** Re-validates chosen seats against sold tickets and occupancy prior to checkout. */
export function validateSeatsBeforeCheckout(
  selectedSeats: number[],
  from: string,
  to: string,
  date: string,
  time: string,
  category: Category,
  count: number,
  soldTickets: SoldTicketRecord[] = [],
): { ok: boolean; conflicts: number[]; suggestedSeats: number[] } {
  const conflicts = selectedSeats.filter(
    (s) => seatStatus(s, from, to, date, time, category, soldTickets) !== "available",
  );
  const validSelected = selectedSeats.filter((s) => !conflicts.includes(s));
  const freePool = availableSeatsForCategory(from, to, date, time, category, soldTickets).filter(
    (s) => !validSelected.includes(s),
  );
  const needed = Math.max(0, count - validSelected.length);
  const suggestedSeats =
    freePool.length >= needed ? [...validSelected, ...pickBestSeats(freePool, needed)] : [];
  return {
    ok: conflicts.length === 0 && selectedSeats.length === count,
    conflicts,
    suggestedSeats,
  };
}
