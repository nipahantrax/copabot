/** Fallback HTML document returned when an unrecoverable SSR error occurs. */
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>No pudimos cargar esta página</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #0b0b0c; color: #f8f8f8; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; background: rgba(33,35,37,0.6); }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #b4b7bd; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.6rem 1.1rem; border-radius: 999px; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #ec0618; color: #fff; }
      .secondary { background: transparent; color: #fff; border-color: rgba(255,255,255,0.2); }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>No pudimos cargar esta página</h1>
      <p>Ocurrió un inconveniente temporal. Puedes reintentar o volver al inicio.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Reintentar</button>
        <a class="secondary" href="/">Ir al inicio</a>
      </div>
    </div>
  </body>
</html>`;
}
