import { describe, expect, it } from "vitest";
import {
  ARRIVAL_MINUTES,
  CITIES,
  SENIOR_DISCOUNT,
  availabilitySummary,
  availableSeatsForCategory,
  fareTotal,
  pickBestSeats,
  seatCategory,
  seatStatus,
  validateSeatsBeforeCheckout,
  type SoldTicketRecord,
} from "@/features/booking/services/booking-engine";
import { bookingCopy } from "@/features/booking/copy/booking-copy";
import { parseVoiceCommand } from "@/features/assistant/services/voice-commands";
import {
  BOLIVIA_DEPARTMENTS,
  SECTORS,
  buildRichTourismReply,
} from "@/features/tourism/data/bolivia-directory";
import {
  buildSalesBotReply,
  type BotBookingContext,
} from "@/features/assistant/services/sales-bot";

describe("Official travel rules and copy", () => {
  it("requires arrival 20 minutes before departure", () => {
    expect(ARRIVAL_MINUTES).toBe(20);
  });

  it("uses the updated payment receipt CTA label", () => {
    expect(bookingCopy.es.requestQR).toBe("Enviar comprobante de pago");
    expect(bookingCopy.en.requestQR).toBe("Send payment receipt");
  });

  it("discounts each senior fare by 20 percent and clamps bounds", () => {
    expect(SENIOR_DISCOUNT).toBe(0.2);
    expect(fareTotal(120, 1, 1)).toBe(96);
    expect(fareTotal(120, 2, 1)).toBe(216);
    expect(fareTotal(120, 2, 5)).toBe(192);
    expect(fareTotal(120, 2, -1)).toBe(240);
  });

  it("maps seat numbers to the correct double-decker categories", () => {
    expect(seatCategory(1)).toBe("leito");
    expect(seatCategory(12)).toBe("leito");
    expect(seatCategory(13)).toBe("cama");
    expect(seatCategory(28)).toBe("cama");
    expect(seatCategory(29)).toBe("semi");
    expect(seatCategory(56)).toBe("semi");
  });
});

describe("Live seat availability and sold-seat conflict detection", () => {
  it("marks previously sold seats as sold and removes them from available seats", () => {
    const before = availableSeatsForCategory(
      "La Paz",
      "Cochabamba",
      "2026-12-20",
      "20:30",
      "leito",
    );
    expect(before.length).toBeGreaterThan(1);
    const targetSeat = before[0]!;
    const soldTickets: SoldTicketRecord[] = [
      {
        code: "DEMO-001",
        from: "La Paz",
        to: "Cochabamba",
        date: "2026-12-20",
        time: "20:30",
        seats: [targetSeat],
      },
    ];

    expect(
      seatStatus(targetSeat, "La Paz", "Cochabamba", "2026-12-20", "20:30", "leito", soldTickets),
    ).toBe("sold");
    const after = availableSeatsForCategory(
      "La Paz",
      "Cochabamba",
      "2026-12-20",
      "20:30",
      "leito",
      soldTickets,
    );
    expect(after).not.toContain(targetSeat);
    expect(after.length).toBe(before.length - 1);
  });

  it("blocks checkout when a selected seat was sold and suggests a free replacement", () => {
    const free = availableSeatsForCategory("La Paz", "Cochabamba", "2026-12-20", "20:30", "leito");
    const first = free[0]!;
    const soldTickets: SoldTicketRecord[] = [
      {
        code: "DEMO-002",
        from: "La Paz",
        to: "Cochabamba",
        date: "2026-12-20",
        time: "20:30",
        seats: [first],
      },
    ];
    const check = validateSeatsBeforeCheckout(
      [first],
      "La Paz",
      "Cochabamba",
      "2026-12-20",
      "20:30",
      "leito",
      1,
      soldTickets,
    );
    expect(check.ok).toBe(false);
    expect(check.conflicts).toEqual([first]);
    expect(check.suggestedSeats.length).toBe(1);
    expect(check.suggestedSeats[0]).not.toBe(first);
  });

  it("picks contiguous seats when available and summarizes departure classes", () => {
    expect(pickBestSeats([1, 3, 4, 5, 8], 2)).toEqual([3, 4]);
    const summary = availabilitySummary("La Paz", "Santa Cruz", "2026-12-20", "20:30");
    expect(summary.total).toBe(summary.leito.count + summary.cama.count + summary.semi.count);
    expect(summary.leito.fare).toBeGreaterThan(summary.cama.fare);
    expect(summary.cama.fare).toBeGreaterThan(summary.semi.fare);
  });
});

describe("All 9 Bolivian departments, partner directory, and deterministic chatbot", () => {
  it("covers all 9 departments, 3 sectors, 41 unique attraction images, lodgings, and emergencies", () => {
    expect(CITIES).toHaveLength(9);
    expect(BOLIVIA_DEPARTMENTS).toHaveLength(9);
    expect(new Set(BOLIVIA_DEPARTMENTS.map((d) => d.department)).size).toBe(9);
    expect(SECTORS).toEqual(["Andino", "Valles", "Oriente y Amazonía"]);

    const imgs = BOLIVIA_DEPARTMENTS.flatMap((g) => g.attractions.map((a) => a.img));
    expect(imgs).toHaveLength(41);
    expect(imgs.every(Boolean)).toBe(true);
    expect(new Set(imgs).size).toBe(41);

    for (const dept of BOLIVIA_DEPARTMENTS) {
      expect(dept.lodgings.length).toBeGreaterThan(0);
      expect(dept.businesses.length).toBeGreaterThan(0);
      expect(dept.emergencies.police).toBe("110");
      expect(dept.emergencies.terminalAddress.length).toBeGreaterThan(5);
    }
  });

  it("parses voice commands including Beni and Pando", () => {
    expect(parseVoiceCommand("Quiero ir a Beni mañana en leito de noche")).toEqual({
      to: "Trinidad",
      category: "leito",
      dayNight: "night",
      tomorrow: true,
    });
    expect(parseVoiceCommand("Cobija por la mañana en semi cama")).toEqual({
      to: "Cobija",
      category: "semi",
      dayNight: "day",
    });
  });

  it("returns rich hotels, businesses, and emergency contacts in buildRichTourismReply", () => {
    const reply = buildRichTourismReply("Hoteles y emergencias en Beni con 600 Bs", 120);
    expect(reply).toContain("Trinidad");
    expect(reply).toContain("Beni");
    expect(reply).toContain("Laguna Suárez");
    expect(reply).toContain("Hoteles y hostales recomendados");
    expect(reply).toContain("110");
    expect(reply).toContain("Presupuesto Bs. 600");

    expect(buildRichTourismReply("")).toContain("9 departamentos");
  });

  it("combines routes, sells tickets, and opens partner/emergency directory in buildSalesBotReply", () => {
    const ctx: BotBookingContext = {
      from: "La Paz",
      to: "Cochabamba",
      date: "2026-12-20",
      today: "2026-12-20",
      time: "20:30",
      cat: "leito",
      count: 1,
      seats: [],
      step: 0,
      savedTickets: [],
      lang: "es",
    };

    const chipReply = buildSalesBotReply("2 Leito a Santa Cruz mañana", ctx);
    expect(chipReply.text).toContain("2 asientos");
    expect(chipReply.actions[0]?.type).toBe("apply_booking");
    if (chipReply.actions[0]?.type === "apply_booking") {
      expect(chipReply.actions[0].to).toBe("Santa Cruz");
      expect(chipReply.actions[0].count).toBe(2);
      expect(chipReply.actions[0].cat).toBe("leito");
      expect(chipReply.actions[0].seats?.length).toBe(2);
      expect(chipReply.actions[0].targetStep).toBe(4);
    }

    const hotelReply = buildSalesBotReply("Hoteles y turismo en Beni", ctx);
    expect(hotelReply.text).toContain("Eco-Hotel Laguna del Beni");
    expect(hotelReply.text).toContain("110");
    expect(hotelReply.actions[0]?.type).toBe("open_city_detail");
  });
});
