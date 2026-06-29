# Deploy

## Requisitos

- Node.js 18+
- Cuenta en Auth0 con aplicación Single Page Application configurada
- Hosting estático (Netlify, Vercel, Cloudflare Pages, etc.)

## Pasos

1. Compilar la aplicación:

```bash
npm run build
```

2. El directorio `dist/` contiene los archivos estáticos listos para desplegar.

3. Configurar las variables de entorno en el hosting (obtén los valores en [Auth0 Dashboard](https://manage.auth0.com) → Applications → tu-app):

```
VITE_AUTH0_DOMAIN=vzlaubica.us.auth0.com
VITE_AUTH0_CLIENT_ID=tu-client-id
```

4. Configurar en Auth0 Dashboard:

| URL | Valor |
|---|---|
| Allowed Callback URLs | `https://tudominio.com` |
| Allowed Logout URLs | `https://tudominio.com` |
| Allowed Web Origins | `https://tudominio.com` |

## Netlify (ejemplo)

Crear `netlify.toml` en la raíz:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Vercel (ejemplo)

Crear `vercel.json` en la raíz:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
