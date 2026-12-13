import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle, Phone, Mail, Volume2 } from "lucide-react";
import { BookingShell, AppHeader, BottomNav } from "@/features/booking/components/shell";
import { Button } from "@/components/ui/button";
import { speak, stopSpeak } from "@/core/i18n/speech";
import { ARRIVAL_MINUTES, SENIOR_DISCOUNT } from "@/features/booking/services/booking-engine";

export const Route = createFileRoute("/ayuda")({
  head: () => ({
    meta: [
      { title: "Ayuda y boletería oficial | Trans Copacabana 1 MEM" },
      {
        name: "description",
        content:
          "Contactos oficiales de boletería, WhatsApp, reclamos, requisitos de viaje y asistencia de Trans Copacabana 1 MEM.",
      },
      { property: "og:title", content: "Ayuda y boletería | Trans Copacabana 1 MEM" },
      {
        property: "og:description",
        content: "Consulta teléfonos oficiales y requisitos para tu próximo viaje en Bolivia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Help,
});

function Help() {
  useEffect(() => () => stopSpeak(), []);

  return (
    <BookingShell>
      <AppHeader />
      <main className="institutional-main">
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/">
            <ArrowLeft />
            Volver a reservar
          </Link>
        </Button>
        <h1>Estamos contigo.</h1>
        <p className="intro">Boletería oficial · Trans Copacabana 1 MEM</p>
        <Button
          variant="ghost"
          onClick={() =>
            speak(
              "Preséntate veinte minutos antes de la salida con tu documento. El descuento para adultos mayores es del veinte por ciento. Si viaja un menor sin ambos padres, necesita permiso de la Defensoría de la Niñez. Consulta las normas de equipaje en boletería.",
              "es",
            )
          }
        >
          <Volume2 />
          Escuchar información de viaje
        </Button>
        <section>
          <h2>Hablemos de tu viaje</h2>
          {["76768202", "76766876", "76764406", "76764407"].map((n) => (
            <a
              className="contact-link"
              key={n}
              href={`https://wa.me/591${n}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle />
              <span>
                <small>WhatsApp · Boletería</small>
                {n}
              </span>
            </a>
          ))}
          <a className="contact-link" href="tel:+59122282135">
            <Phone />
            <span>
              <small>Teléfono fijo</small>(2) 2282135
            </span>
          </a>
          <a
            className="contact-link"
            href="https://wa.me/59172202290"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle />
            <span>
              <small>Reclamos y sugerencias</small>72202290
            </span>
          </a>
          <a className="contact-link" href="mailto:transcopacabana1mem@outlook.com">
            <Mail />
            <span>
              <small>Correo electrónico</small>transcopacabana1mem@outlook.com
            </span>
          </a>
        </section>
        <section>
          <h2>Antes de viajar</h2>
          <p>
            Preséntate <strong>{ARRIVAL_MINUTES} minutos antes</strong> de la salida con tu C.I. o
            pasaporte y tu boleto confirmado.
          </p>
          <p className="mt-4">
            Adulto mayor: <strong>{SENIOR_DISCOUNT * 100}% de descuento</strong>. Boletería
            verificará la documentación correspondiente.
          </p>
        </section>
        <section>
          <h2>Viaje de menores</h2>
          <p>
            Si el menor no viaja con ambos padres, debe presentar el permiso de viaje de la
            Defensoría de la Niñez y Adolescencia junto con su documento.
          </p>
        </section>
        <section>
          <h2>Tu equipaje</h2>
          <p>
            Identifica tu equipaje y conserva el comprobante de despacho. No transportes materiales
            peligrosos. Confirma con boletería el peso permitido, los artículos restringidos y las
            tarifas de exceso antes de viajar.
          </p>
        </section>
        <section>
          <h2>Pagos y comprobantes</h2>
          <p>
            Usa el botón Enviar comprobante de pago y confirma el destinatario antes de transferir.
            Adjunta tu comprobante en el chat de WhatsApp para su revisión. Esta app aún es una
            demostración: no recibe pagos ni confirma asientos en tiempo real.
          </p>
        </section>
      </main>
      <BottomNav active="help" />
    </BookingShell>
  );
}
