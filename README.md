# VzlaUbica

Plataforma que conecta familias venezolanas que necesitan refugio con quienes pueden ofrecerlo.

---

## Acerca de VzlaUbica

### Problema

En Venezuela, las emergencias y crisis humanitarias desplazan a miles de familias que necesitan un techo temporal. No existe una forma segura y confiable de conectar a quienes buscan refugio con quienes pueden ofrecerlo.

### Solución

VzlaUbica es una plataforma web liviana que permite:

1. **Registro simple** — El usuario crea una cuenta y define su rol en un "suiche": *Busco Refugio* u *Ofrezco Refugio*.
2. **Búsqueda por ubicación** — Selecciona Estado ➡️ Municipio ➡️ Sector (sin GPS, para ahorrar batería y datos).
3. **Sistema de Match** — Nadie ve datos de contacto hasta que ambas partes aceptan la conexión.
4. **Validación con ONGs** — Instituciones aliadas verifican perfiles y otorgan una "medalla verde" de confianza.
5. **Modo carga ligera** — Diseño de texto puro, botones grandes y sin elementos pesados, optimizado para redes 2G/3G.

### Público objetivo

- Familias desplazadas que buscan refugio temporal.
- Personas u organizaciones que ofrecen espacio en sus hogares.
- ONGs y asociaciones civiles que validan perfiles.

---

## Stack

- React 19 + Vite 8
- Auth0 (autenticación)
- react-router-dom

## Comandos

```bash
npm run dev      # iniciar servidor de desarrollo
npm run build    # compilar para producción
npm run preview  # previsualizar build
npm run lint     # ejecutar oxlint
```

## Variables de entorno

Copiar `.env.template` a `.env` y llenar las credenciales de Auth0.

## Estructura

```
src/
├── auth/          # Configuración y provider de Auth0
├── pages/         # Componentes de página
├── routes/        # Rutas y componentes de protección
├── App.jsx        # Definición de rutas
└── main.jsx       # Entry point
```

---

## Deploy

### Requisitos

- Node.js 18+
- Cuenta en Auth0 con aplicación Single Page Application configurada
- Hosting estático (Netlify, Vercel, Cloudflare Pages, etc.)

### Pasos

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

### Netlify (ejemplo)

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

### Vercel (ejemplo)

Crear `vercel.json` en la raíz:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Release Notes

### v0.1.0 (2026-06-29)

#### Implementado

- Autenticación con Auth0 (login/registro/logout)
- Rutas públicas y protegidas con react-router-dom
- Página de login con diseño minimalista
- Dashboard placeholder protegido
- Configuración de entorno con variables Vite

#### Próximamente

- Suiche Busco/Ofrezco refugio
- Formularios de registro de perfil (familia / espacio)
- Catálogo de búsqueda por ubicación
- Sistema de solicitudes y match
- Validación con ONGs
