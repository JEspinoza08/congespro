# CONGESPRO - React + Vite

Proyecto convertido desde TanStack Start/Lovable a React + Vite.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Logo y favicon

El proyecto original solo incluía una referencia JSON al logo de Lovable, no el archivo físico del logo. Para que la web compile fuera de Lovable, dejé un placeholder local en:

- `public/logo.svg`
- `public/favicon.svg`

Cuando tengas el logo real:

1. Copia tu logo a `public/logo.png` o `public/logo.jpg`.
2. Edita `src/assets/congespro-logo.asset.json` y cambia:

```json
"url": "/logo.svg"
```

por:

```json
"url": "/logo.png"
```

3. Para favicon, reemplaza `public/favicon.svg` o cambia el `<link rel="icon">` en `index.html`.

## Notas de conversión

- Se eliminó TanStack Start / SSR.
- Se creó `src/main.tsx`, `src/App.tsx`, `index.html` y `vite.config.ts` estándar.
- Se eliminaron archivos/server routes no usados.
- Build validado correctamente con `npm run build`.
