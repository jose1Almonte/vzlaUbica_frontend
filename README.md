# VzlaUbica

Plataforma que conecta familias venezolanas que necesitan refugio con quienes pueden ofrecerlo.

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

Copiar `.env.example` a `.env` y llenar las credenciales de Auth0.

## Estructura

```
src/
├── auth/          # Configuración y provider de Auth0
├── pages/         # Componentes de página
├── routes/        # Rutas y componentes de protección
├── App.jsx        # Definición de rutas
└── main.jsx       # Entry point
```
