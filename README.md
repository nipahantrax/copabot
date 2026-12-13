# Trans Copacabana 1 MEM — Boletería Digital y Guía de Bolivia

Aplicación web móvil de boletería digital demostrativa para **Trans Copacabana 1 MEM**, construida con **TanStack Start**, **React 19**, **TypeScript**, **Tailwind CSS v4** y **Vitest**.

## Arquitectura del Proyecto

```text
src/
  assets/                     # Recursos gráficos locales (bus, CopaBot, 9 departamentos y atractivos)
  components/
    common/                   # Identidad visual reutilizable (BrandLogoMark, BrandBadge)
    ui/                       # Primitivas de sistema de diseño (Radix UI + Tailwind)
  core/
    i18n/                     # Configuración multiidioma (ES, QU, AY, EN) y síntesis de voz
    telemetry/                # Captura de errores SSR/CSR y página de fallback
  features/
    assistant/
      components/             # GuideBot (Ventas, Turismo y Directorio) y VoiceAssistant
      services/               # Motor NLU determinístico (sales-bot.ts) y comandos de voz
    booking/
      components/             # BookingShell, AppHeader, BottomNav y CityDetail (3 pestañas)
      copy/                   # Textos localizados del flujo de 8 pasos
      services/               # Motor compartido de tarifas, disponibilidad y conflictos de asientos
    tourism/
      data/                   # Directorio de los 9 departamentos, sectores, hoteles, negocios y SOS
  lib/
    utils.ts                  # Utilidad `cn` para componentes UI
  routes/                     # Rutas TanStack Router (/, /empresa, /ayuda, __root)
  test/                       # Pruebas unitarias y de enrutamiento (Vitest)
```

## Capacidades Principales

- **Cobertura nacional (9 departamentos y 3 sectores):** La Paz, Cochabamba, Santa Cruz, Chuquisaca (Sucre), Potosí, Oruro, Tarija, Beni (Trinidad) y Pando (Cobija), filtrables por sector (_Andino_, _Valles_, _Oriente y Amazonía_).
- **Motor de reservas y prevención de doble venta:** Control de cupos por clase (`Leito 180°`, `Cama 160°`, `Semi Cama 140°`), validación contra boletos guardados, autoselección de asientos contiguos y navegación por teclado.
- **Directorio comercial y turístico extensible:** Cada departamento incluye lugares turísticos, alojamientos aliados (`Hotel` / `Hostal` / `Eco-Lodge`), comercios locales con soporte para espacios patrocinados (`sponsored` / `partnerTag`) y contactos de emergencia (`110`, `119`, `165`, `156`, terminal y hospital de referencia).
- **CopaBot determinístico (sin IA):** Interpreta rutas combinadas, horarios, clases de bus, descuentos de adulto mayor, preguntas de turismo/hoteles/emergencias y ejecuta acciones directas sobre la reserva.

## Scripts de Desarrollo

```sh
npm install
npm run dev       # Servidor local en http://localhost:8080/
npm test          # Pruebas unitarias y de rutas con Vitest
npm run lint      # ESLint + Prettier
npm run build     # Compilación de producción cliente + SSR/Nitro
```
