# PoliMarket

Marketplace universitario con frontend React/Vite y backend Express/MySQL.

## Requisitos

- Node.js 20.19+ y npm
- MySQL/XAMPP con la base de datos `polimarket`
- Proyecto de Firebase con autenticación por correo habilitada

## Configuración

1. Instala dependencias desde la raíz:

   ```bash
   npm install
   npm --prefix backend install
   npm --prefix frontend install
   ```

2. Copia `frontend/.env.example` a `frontend/.env.local` y completa los valores de tu proyecto Firebase.

3. En Firebase Console habilita **Authentication → Sign-in method → Correo electrónico/Contraseña**.

4. Ejecuta `npm run dev` para levantar backend (`http://localhost:3000`) y frontend (`http://localhost:5173`).

## Cuentas

El registro envía un correo de verificación. La cuenta solo puede iniciar sesión después de abrir el enlace de activación. Si el correo no llega, usa **Reenviar verificación** en la pantalla de login.
