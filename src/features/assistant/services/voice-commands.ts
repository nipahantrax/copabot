/**
 * Deterministic Spanish voice-transcript parser for hands-free booking shortcuts.
 * Recognizes all 9 Bolivian departments, travel dates, day/night windows, and coach classes.
 */

export type VoiceCommand = {
  to?: string;
  from?: string;
  dayNight?: "day" | "night";
  category?: "leito" | "cama" | "semi";
  tomorrow?: boolean;
};

const CITY_LABELS: Record<string, string> = {
  "la paz": "La Paz",
  cochabamba: "Cochabamba",
  "santa cruz": "Santa Cruz",
  sucre: "Sucre",
  chuquisaca: "Sucre",
  potosi: "Potosí",
  oruro: "Oruro",
  tarija: "Tarija",
  trinidad: "Trinidad",
  beni: "Trinidad",
  cobija: "Cobija",
  pando: "Cobija",
};

/** Extracts structured booking parameters from a browser SpeechRecognition transcript. */
export function parseVoiceCommand(raw: string): VoiceCommand {
  const text = raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const cmd: VoiceCommand = {};

  for (const [alias, label] of Object.entries(CITY_LABELS)) {
    if (text.includes(alias)) {
      cmd.to = label;
      break;
    }
  }
  if (
    /de dia|por la manana|manana temprano|temprano/.test(text) &&
    !/manana$|pasado manana|manana quiero|manana deseo/.test(text)
  ) {
    cmd.dayNight = "day";
  }
  if (/de noche|por la noche|nocturno/.test(text)) {
    cmd.dayNight = "night";
  }
  if (/leito|suite|180/.test(text)) {
    cmd.category = "leito";
  } else if (/semi/.test(text)) {
    cmd.category = "semi";
  } else if (/cama|160/.test(text)) {
    cmd.category = "cama";
  }
  if (/manana/.test(text) && !/de dia|por la manana/.test(text)) {
    cmd.tomorrow = true;
  }
  return cmd;
}
