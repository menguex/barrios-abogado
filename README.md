# Barrios Abogado

Sitio web del estudio jurídico Barrios Abogado (Chile). Sitio estático HTML/CSS/JS.

**Producción:** [https://barriosabogado.cl](https://barriosabogado.cl)  
**Repositorio:** [github.com/menguex/barrios-abogado](https://github.com/menguex/barrios-abogado)  
**Deploy:** Vercel (`barrios-abogado`)

## Páginas

- `index.html` — Inicio
- `filosofia.html` — Filosofía del estudio
- `reserva.html` — Reserva guiada
- `planes.html` — Honorarios

## Desarrollo local

```bash
python3 -m http.server 8765
```

Abrir `http://localhost:8765`

## Asesor digital (chat)

Widget flotante en todas las páginas principales. Orienta sobre servicios del estudio sin sustituir la consulta con el abogado.

- Motor local: siempre activo (`shared-chat-knowledge.js` + `legal-chat.js`)
- IA en Vercel: `/api/chat` usa el AI Gateway con `VERCEL_OIDC_TOKEN` (lo inyecta el despliegue; modelo `openai/gpt-4o-mini`). Si existe `OPENAI_API_KEY` y no hay token OIDC, se usa la API de OpenAI. Sin ninguna de las dos, el widget ofrece WhatsApp y no muestra un error.

## Deploy

Compatible con Vercel como sitio estático (sin build). El dominio `barriosabogado.cl` apunta al proyecto `barrios-abogado`.

```bash
npx vercel --prod
```
