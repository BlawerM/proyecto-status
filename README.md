# React + Vite

## Conexión con la API

En desarrollo, las peticiones usan el proxy de Vite hacia `http://localhost:3000`. El proxy toma su destino de `VITE_API_URL`; si no está definida, usa `http://localhost:3000`.

Ejemplo local:

```env
VITE_API_URL=http://localhost:3000
```

En Vercel, agrega `VITE_API_URL` en **Settings → Environment Variables** con la URL pública base del backend, sin terminar en `/tasks`. Por ejemplo:

```text
https://mi-backend.vercel.app
```

El proyecto añadirá automáticamente `/tasks` a esta URL. También puede configurarse directamente con la URL completa que termine en `/tasks`. El backend debe permitir CORS desde el dominio de Vercel.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
