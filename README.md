# Barberia El Filo - Sistema de Reservas

Aplicacion front-end con React + Vite que consume una API REST
simulada con MockAPI.io. Usa Bootstrap 5 via CDN para los estilos.

## Estructura del proyecto

```
barberia-reservas/
├── index.html                  <- Bootstrap se carga aqui por CDN
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                <- Punto de entrada de React
    ├── App.jsx                 <- Estado global + GET, POST, DELETE
    ├── services/
    │   └── reservasService.js  <- Todas las llamadas fetch a la API
    └── components/
        ├── ReservaForm.jsx     <- Formulario nueva reserva
        ├── ReservaList.jsx     <- Lista de reservas
        ├── ReservaCard.jsx     <- Tarjeta de cada reserva
        ├── StatusBadge.jsx     <- Badge de estado
        └── Toast.jsx           <- Alerta flotante
```

## Como correr el proyecto

```bash
npm install
npm run dev
```

Luego abre http://localhost:5173 en el navegador.

## Cambiar la URL de la API

Edita la variable BASE_URL en src/services/reservasService.js:

```js
// MockAPI (en la nube)
const BASE_URL = "https://TU_ID.mockapi.io/api/v1/reservas";

// JSON Server (local) - corre: npx json-server --watch db.json --port 3001
const BASE_URL = "http://localhost:3001/reservas";
```
