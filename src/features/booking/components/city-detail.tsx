import { useEffect, useRef, useState } from "react";
import {
  Mountain,
  Languages,
  Sparkles,
  X,
  MapPin,
  Check,
  Building,
  Store,
  PhoneCall,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  listPartnerDirectory,
  type DepartmentGuide,
} from "@/features/tourism/data/bolivia-directory";

type DetailTab = "tourism" | "partners" | "emergency";

/**
 * Interactive 3-tab department modal presenting:
 * 1) Tourist attractions with photography
 * 2) Partner hotels, hostals, and local businesses (ready for sponsored listings)
 * 3) Terminal address, local hospital, and Bolivian emergency numbers
 */
export function CityDetail({
  guide,
  cityImage,
  attractionImages,
  onClose,
  onSelect,
  selected,
}: {
  guide: DepartmentGuide;
  cityImage: string;
  attractionImages: Record<string, string>;
  onClose: () => void;
  onSelect: () => void;
  selected: boolean;
}) {
  const [tab, setTab] = useState<DetailTab>("tourism");
  const closeRef = useRef<HTMLButtonElement>(null);
  const { lodgings, businesses } = listPartnerDirectory(guide);

  useEffect(() => {
    setTab("tourism");
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guide.city, onClose]);

  return (
    <div
      className="city-detail-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="city-detail-title"
      onClick={onClose}
    >
      <div className="city-detail" onClick={(e) => e.stopPropagation()}>
        <div className="city-detail-hero">
          <img src={cityImage} alt={`${guide.city}, ${guide.department}`} />
          <Button
            ref={closeRef}
            variant="ghost"
            size="icon"
            className="city-detail-close"
            onClick={onClose}
            aria-label="Cerrar detalle de departamento"
          >
            <X size={16} />
          </Button>
          <div className="city-detail-title">
            <span className="dept-sector-badge">
              Dpto. {guide.department} · {guide.sector}
            </span>
            <h2 id="city-detail-title">{guide.city}</h2>
            <p>{guide.intro}</p>
          </div>
        </div>

        <div className="city-detail-facts">
          <div>
            <Mountain size={15} aria-hidden="true" />
            <span>Altura</span>
            <strong>{guide.altitude}</strong>
          </div>
          <div>
            <Languages size={15} aria-hidden="true" />
            <span>Idiomas</span>
            <strong>{guide.languages}</strong>
          </div>
          <div>
            <Sparkles size={15} aria-hidden="true" />
            <span>Clima</span>
            <strong>{guide.climate}</strong>
          </div>
        </div>

        <div className="detail-tabs" role="tablist" aria-label="Secciones del departamento">
          <Button
            type="button"
            variant="ghost"
            role="tab"
            aria-selected={tab === "tourism"}
            className={tab === "tourism" ? "detail-tab active" : "detail-tab"}
            onClick={() => setTab("tourism")}
          >
            <MapPin size={13} aria-hidden="true" />
            Turismo ({guide.attractions.length})
          </Button>
          <Button
            type="button"
            variant="ghost"
            role="tab"
            aria-selected={tab === "partners"}
            className={tab === "partners" ? "detail-tab active" : "detail-tab"}
            onClick={() => setTab("partners")}
          >
            <Building size={13} aria-hidden="true" />
            Hoteles y Negocios
          </Button>
          <Button
            type="button"
            variant="ghost"
            role="tab"
            aria-selected={tab === "emergency"}
            className={tab === "emergency" ? "detail-tab active" : "detail-tab"}
            onClick={() => setTab("emergency")}
          >
            <ShieldAlert size={13} aria-hidden="true" />
            Emergencias
          </Button>
        </div>

        {tab === "tourism" && (
          <div className="city-detail-attractions">
            {guide.attractions.map((a) => (
              <article key={a.name} className="attraction-card glass-panel">
                <img
                  src={(a.img && attractionImages[a.img]) || cityImage}
                  alt={a.name}
                  loading="lazy"
                  width={768}
                  height={1024}
                />
                <div>
                  <strong>{a.name}</strong>
                  <span className="attraction-cost">{a.cost}</span>
                  <p>{a.history}</p>
                  <small>{a.tip}</small>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "partners" && (
          <div className="city-detail-partners">
            <h3 className="city-detail-subtitle">
              <Building size={14} aria-hidden="true" /> Hoteles y hostales recomendados
            </h3>
            {lodgings.map((h) => (
              <article key={h.id} className="partner-card glass-panel">
                <div className="partner-head">
                  <strong>{h.name}</strong>
                  <span className={h.sponsored ? "partner-badge sponsored" : "partner-badge"}>
                    {h.partnerTag ?? h.kind}
                  </span>
                </div>
                <small className="partner-meta">
                  {h.kind} · {h.tier} · Bs. {h.pricePerNightBs}/noche
                </small>
                <p>{h.address}</p>
                <small className="partner-sub">
                  {h.zone} · Tel. {h.phone}
                </small>
                <div className="category-perks">
                  {h.amenities.map((am) => (
                    <span key={am}>{am}</span>
                  ))}
                </div>
              </article>
            ))}

            <h3 className="city-detail-subtitle">
              <Store size={14} aria-hidden="true" /> Negocios y gastronomía local
            </h3>
            {businesses.map((b) => (
              <article key={b.id} className="partner-card glass-panel">
                <div className="partner-head">
                  <strong>{b.name}</strong>
                  <span className={b.sponsored ? "partner-badge sponsored" : "partner-badge"}>
                    {b.partnerTag ?? b.category}
                  </span>
                </div>
                <small className="partner-meta">
                  {b.category} · {b.priceRange} · {b.hours}
                </small>
                <p>{b.specialty}</p>
                <small className="partner-sub">Dir.: {b.address}</small>
              </article>
            ))}
          </div>
        )}

        {tab === "emergency" && (
          <div className="city-detail-partners">
            <article className="partner-card glass-panel">
              <div className="partner-head">
                <strong>{guide.emergencies.terminalName}</strong>
                <span className="partner-badge">Terminal</span>
              </div>
              <p>{guide.emergencies.terminalAddress}</p>
              <small className="partner-sub">Teléfono: {guide.emergencies.terminalPhone}</small>
            </article>
            <article className="partner-card glass-panel">
              <div className="partner-head">
                <strong>Números de emergencia (Bolivia)</strong>
                <PhoneCall size={14} aria-hidden="true" />
              </div>
              <div className="emergency-grid">
                <div>
                  <span>Policía</span>
                  <strong>{guide.emergencies.police}</strong>
                </div>
                <div>
                  <span>Ambulancia</span>
                  <strong>{guide.emergencies.ambulance}</strong>
                </div>
                <div>
                  <span>Bomberos</span>
                  <strong>{guide.emergencies.fire}</strong>
                </div>
                <div>
                  <span>Defensoría</span>
                  <strong>{guide.emergencies.childProtection}</strong>
                </div>
              </div>
              <small className="partner-sub">{guide.emergencies.localHospital}</small>
            </article>
          </div>
        )}

        <div className="city-detail-cta">
          <Button className="primary-action" onClick={onSelect}>
            <span>{selected ? "Destino seleccionado" : `Viajar a ${guide.city}`}</span>
            <span className="action-circle">
              <Check />
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
