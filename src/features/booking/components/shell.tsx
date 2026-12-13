import { Link } from "@tanstack/react-router";
import {
  BusFront,
  Building2,
  Headphones,
  Ticket,
  ArrowLeft,
  Volume2,
  VolumeX,
  Globe,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogoMark } from "@/components/common/brand-logo";
import { LANGS, type Lang } from "@/core/i18n/speech";
import { bookingCopy } from "@/features/booking/copy/booking-copy";
import bookingBackground from "@/assets/booking-background.jpg";
import type { ReactNode } from "react";

/** Mobile-first frosted glass shell shared across all booking and institutional routes. */
export function BookingShell({ children }: { children: ReactNode }) {
  return (
    <div className="booking-app">
      <img className="app-backdrop-img" src={bookingBackground} alt="" aria-hidden="true" />
      <div className="app-backdrop" aria-hidden="true" />
      <div className="app-shade" aria-hidden="true" />
      <div className="app-inner">{children}</div>
    </div>
  );
}

/** Brand lockup combining the custom SVG emblem and official carrier wordmark. */
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-emblem" aria-hidden="true">
        <BrandLogoMark size={36} />
      </span>
      <span className="brand-copy">
        <strong>
          Trans Copacabana <em>1 MEM</em>
        </strong>
        <small>BOLETERÍA DIGITAL · BOLIVIA</small>
      </span>
    </span>
  );
}

export function AppHeader({
  lang = "es",
  onLang,
  voice = false,
  onVoice,
  back,
}: {
  lang?: Lang;
  onLang?: (l: Lang) => void;
  voice?: boolean;
  onVoice?: () => void;
  back?: (() => void) | undefined;
}) {
  const t = bookingCopy[lang];
  return (
    <header className="app-header">
      {back ? (
        <Button
          variant="ghost"
          size="icon"
          className="circle-control"
          aria-label={t.back}
          onClick={back}
        >
          <ArrowLeft />
        </Button>
      ) : null}
      <Brand />
      <div className="header-tools">
        {onLang && (
          <label className="language-control">
            <Globe size={15} aria-hidden="true" />
            <select
              aria-label="Idioma / Language"
              value={lang}
              onChange={(e) => onLang(e.target.value as Lang)}
            >
              {LANGS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
        )}
        {onVoice && (
          <Button
            size="icon"
            variant="ghost"
            className="circle-control"
            onClick={onVoice}
            aria-label={voice ? t.stop : t.listen}
            aria-pressed={voice}
            title={voice ? t.stop : t.listen}
          >
            {voice ? <Volume2 /> : <VolumeX />}
          </Button>
        )}
      </div>
    </header>
  );
}

export function BottomNav({
  lang = "es",
  active = "home",
  onHome,
  onTicket,
  onGuide,
}: {
  lang?: Lang;
  active?: "home" | "ticket" | "about" | "help" | "guide";
  onHome?: () => void;
  onTicket?: () => void;
  onGuide?: () => void;
}) {
  const t = bookingCopy[lang];
  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      <Button
        asChild
        variant="ghost"
        className={active === "home" ? "nav-item active" : "nav-item"}
      >
        <Link to="/" onClick={onHome} aria-current={active === "home" ? "page" : undefined}>
          <BusFront />
          <span>{t.home}</span>
        </Link>
      </Button>
      <Button
        asChild
        variant="ghost"
        className={active === "about" ? "nav-item active" : "nav-item"}
      >
        <Link to="/empresa" aria-current={active === "about" ? "page" : undefined}>
          <Building2 />
          <span>{t.about}</span>
        </Link>
      </Button>
      <Button
        variant="ghost"
        className={active === "ticket" ? "nav-item active" : "nav-item"}
        onClick={onTicket}
        disabled={!onTicket}
        aria-current={active === "ticket" ? "page" : undefined}
      >
        <Ticket />
        <span>{t.ticket}</span>
      </Button>
      <Button
        variant="ghost"
        className={active === "guide" ? "nav-item active" : "nav-item"}
        onClick={onGuide}
        disabled={!onGuide}
        aria-label={lang === "en" ? "Tourist & Sales Assistant" : "Guía y Boletero"}
        aria-pressed={active === "guide"}
      >
        <Bot />
        <span>{lang === "en" ? "Guide" : "Guía"}</span>
      </Button>
      <Button
        asChild
        variant="ghost"
        className={active === "help" ? "nav-item active" : "nav-item"}
      >
        <Link to="/ayuda" aria-current={active === "help" ? "page" : undefined}>
          <Headphones />
          <span>{t.help}</span>
        </Link>
      </Button>
    </nav>
  );
}
