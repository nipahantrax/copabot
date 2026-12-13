# Learn Taste Rules - Trans Copacabana 1 MEM

Reglas acumuladas durante la auditoría y refinamiento con **Agente Maestro** (`learn-taste`).

## Regla 1: No depender de `.asset.json` remotos de Lovable en assets locales

- **Why:** Los archivos `*.asset.json` con URLs `/__l5e/assets-v1/...` devuelven HTTP 404 fuera de la nube de Lovable y dejan íconos de imagen rota visibles en pantalla.
- **Avoid:** Importar `.asset.json` para el fondo o la flota cuando existen recursos locales (`src/assets/bus.png`) o gradientes CSS nativos.

## Regla 2: Usar Grid de 5 columnas en `BottomNav` móvil

- **Why:** Usar `min-width: 65px` con 5 elementos (`325px` + paddings) recorta el quinto ítem (`Ayuda`) en viewports móviles estrechos.
- **Avoid:** Anchos mínimos fijos mayores al espacio disponible por columna; usar `grid-template-columns: repeat(5, minmax(0, 1fr))`.

## Regla 3: Evitar que botones flotantes bloqueen el eje central de lectura y formularios

- **Why:** Un FAB centrado encima de `BottomNav` tapa selectores, filas de horarios y asientos mientras el usuario hace scroll.
- **Avoid:** Posicionar controles flotantes en `left: 50%` sobre el contenido; anclar el botón de voz en la esquina inferior derecha con `padding-bottom` suficiente (`164px`) en `.app-inner`.

## Regla 4: Mantener hit-areas táctiles >= 44×44px y prevenir zoom en inputs iOS

- **Why:** Controles de `26px–36px` fallan accesibilidad táctil y los `input`/`select` menores a `16px` disparan zoom automático en Safari móvil.
- **Avoid:** Botones sin expansión de área táctil (`::after { inset: -6px }`) y campos de texto por debajo de `16px` en viewports `< 768px`.

## Regla 5: Animaciones solo con `transform` y `opacity` usando `ease-out`

- **Why:** `ease-in` retrasa la respuesta percibida y `transition: all` provoca repintados innecesarios; además `prefers-reduced-motion: reduce` es obligatorio.
- **Avoid:** `transition: all`, `scale(0)` o `ease-in` en transiciones de interfaz; usar `cubic-bezier(0.23, 1, 0.32, 1)`.
