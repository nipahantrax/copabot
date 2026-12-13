import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Volume2 } from "lucide-react";
import { BookingShell, AppHeader, BottomNav } from "@/features/booking/components/shell";
import { Button } from "@/components/ui/button";
import { speak, stopSpeak } from "@/core/i18n/speech";

const mission =
  "Nuestra misión consiste en generar una experiencia de viaje excepcional, superando las expectativas de nuestros clientes, a través de un servicio con los más altos estándares de calidad, seguridad y eficiencia. Alcanzaremos nuestra visión aprovechando economías de escala a través de un proceso de expansión, generando un crecimiento sostenible en la rentabilidad a largo plazo, maximizando el nivel de satisfacción de nuestros clientes, manteniendo un equipo profesional de excelencia, haciendo uso de nuevas tecnologías y entornos digitales.";
const vision =
  "Nuestra visión es llegar a ser la empresa líder en la industria de transportes de pasajeros de la región, capaces de copar todas las rutas rentables y convertirnos en competencia directa de las empresas de transporte aéreo.";

export const Route = createFileRoute("/empresa")({
  head: () => ({
    meta: [
      { title: "Nuestra empresa | Trans Copacabana 1 MEM" },
      {
        name: "description",
        content:
          "Misión, visión e historia de Trans Copacabana 1 MEM, empresa pionera del transporte de pasajeros en Bolivia.",
      },
      { property: "og:title", content: "Nuestra empresa | Trans Copacabana 1 MEM" },
      {
        property: "og:description",
        content: "Nuestra misión, visión y compromiso con los viajes por Bolivia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Company,
});

function Company() {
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
        <h1>Bolivia nos une.</h1>
        <p className="intro">Trans Copacabana 1 MEM · Pioneros del transporte en Bolivia.</p>
        <Button variant="ghost" onClick={() => speak(`${mission} ${vision}`, "es")}>
          <Volume2 />
          Escuchar
        </Button>
        <section>
          <h2>Nuestra misión</h2>
          <p>{mission}</p>
        </section>
        <section>
          <h2>Nuestra visión</h2>
          <p>{vision}</p>
        </section>
        <section>
          <h2>Un camino desde 1954</h2>
          <p>
            La empresa nació como un emprendimiento familiar de Luis Montaño Milán, trasladando
            carga entre Cochabamba y Santa Cruz. Su evolución hacia el transporte de pasajeros
            consolidó una historia de innovación y confort terrestre.
          </p>
        </section>
        <a
          className="official-source"
          href="https://www.transcopacabanamem1.com/quienes-somos"
          target="_blank"
          rel="noopener noreferrer"
        >
          Fuente: información institucional de Trans Copacabana MEM
        </a>
      </main>
      <BottomNav active="about" />
    </BookingShell>
  );
}
