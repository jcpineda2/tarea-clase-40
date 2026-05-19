# Sistema de Reservas - Frontend

Frontend desarrollado con **React**, **JSX**, **Vite** y **Tailwind CSS**, conectado a un backend hecho con **Express**, **MongoDB** y autenticación mediante **JWT**.

Este proyecto permite gestionar reservas y usuarios desde una interfaz web moderna, responsive y organizada.

---

## Tecnologías principales

- React
- Vite
- JSX
- Tailwind CSS
- React Router DOM
- Axios
- SweetAlert2
- JWT para autenticación
- Backend Express + MongoDB

---

## Requisitos previos

Antes de ejecutar el frontend, asegúrate de tener instalado:

- Node.js
- npm
- MongoDB funcionando
- Backend levantado correctamente

El backend debe estar disponible en:

```txt
http://localhost:3003
```

---

## Instalación del frontend

Crear el proyecto con Vite:

```bash
npm create vite@latest reservas-frontend -- --template react
cd reservas-frontend
npm install
```

Instalar dependencias necesarias:

```bash
npm install react-router-dom axios sweetalert2
npm install tailwindcss @tailwindcss/vite
```

---

## Configuración de Tailwind CSS

Archivo:

```txt
vite.config.js
```

Contenido recomendado:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Archivo:

```txt
src/index.css
```

Contenido base:

```css
@import "tailwindcss";

@layer base {
  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    min-width: 320px;
    min-height: 100vh;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: #f8fafc;
    color: #0f172a;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
  }
}
```

---

## Variables de entorno

Crear un archivo `.env` en la raíz del frontend:

```env
VITE_API_URL=http://localhost:3003
```

Importante: en Vite, las variables disponibles en el navegador deben comenzar con `VITE_`.

---

## Ejecutar el proyecto

Primero levantar el backend:

```bash
cd fs-2-39
npm install
npm run dev
```

Luego levantar el frontend:

```bash
cd reservas-frontend
npm run dev
```

Abrir en el navegador:

```txt
http://localhost:5173
```

---

## Estructura sugerida del frontend

```txt
src/
├── componentes/
│   ├── layout/
│   │   ├── Cabecera.jsx
│   │   └── Layout.jsx
│   ├── reservas/
│   │   ├── DetalleReservaItem.jsx
│   │   └── ReservaCard.jsx
│   ├── rutas/
│   │   └── RutaProtegida.jsx
│   ├── ui/
│   │   ├── Boton.jsx
│   │   ├── Campo.jsx
│   │   └── Tarjeta.jsx
│   └── usuarios/
│       ├── DetalleUsuarioItem.jsx
│       └── UsuarioCard.jsx
├── contextos/
│   └── AuthContext.jsx
├── paginas/
│   ├── CrearReserva.jsx
│   ├── CrearUsuario.jsx
│   ├── DetalleReserva.jsx
│   ├── DetalleUsuario.jsx
│   ├── EditarReserva.jsx
│   ├── EditarUsuario.jsx
│   ├── Inicio.jsx
│   ├── Login.jsx
│   ├── Reservas.jsx
│   └── Usuarios.jsx
├── servicios/
│   ├── api.js
│   ├── authServicio.js
│   ├── reservasServicio.js
│   └── usuariosServicio.js
├── utilidades/
│   └── fechas.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## Cliente API

Archivo:

```txt
src/servicios/api.js
```

Este archivo centraliza la conexión con el backend.

```js
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((configuracion) => {
  const token = localStorage.getItem("token");

  if (token) {
    configuracion.headers.Authorization = `Bearer ${token}`;
  }

  return configuracion;
});
```

Con esto, cada petición protegida enviará automáticamente el token JWT si existe en `localStorage`.

---

## Autenticación

El login se conecta con:

```http
POST /usuarios/login
```

El backend espera:

```json
{
  "correo": "usuario@email.com",
  "clave": "123456"
}
```

Si el login es correcto, el backend devuelve:

```json
{
  "mensaje": "Login exitoso",
  "token": "TOKEN_JWT"
}
```

El token se guarda en `localStorage` y se administra desde:

```txt
src/contextos/AuthContext.jsx
```

---

## Rutas del frontend

### Rutas públicas

```txt
/
```

Página de inicio.

```txt
/login
```

Formulario de inicio de sesión.

```txt
/reservas
```

Listado de reservas.

```txt
/reservas/:id
```

Detalle de una reserva.

---

### Rutas protegidas

Estas rutas requieren haber iniciado sesión:

```txt
/reservas/nueva
```

Crear reserva.

```txt
/reservas/:id/editar
```

Editar reserva.

```txt
/usuarios
```

Listado de usuarios.

```txt
/usuarios/nuevo
```

Crear usuario.

```txt
/usuarios/:id
```

Detalle de usuario.

```txt
/usuarios/:id/editar
```

Editar usuario.

---

## CRUD de reservas

El frontend utiliza estos endpoints del backend:

```http
GET     /reservas
GET     /reservas/:id
POST    /reservas
PUT     /reservas/:id
DELETE  /reservas/:id
```

### Campos recibidos al listar reservas

```json
{
  "_id": "id_de_mongodb",
  "nombre": "Jonathan Pineda",
  "lugar": "Sala de reuniones",
  "fechaInicio": "2026-05-20T00:00:00.000Z",
  "fechaFin": "2026-05-21T00:00:00.000Z"
}
```

### Campos enviados al crear o editar reservas

```json
{
  "lugar": "Sala de reuniones",
  "solicitante": "Jonathan Pineda",
  "fecha_ini": "2026-05-20",
  "fecha_fin": "2026-05-21"
}
```

Aunque el backend devuelve `nombre`, al crear o editar espera `solicitante`.

---

## CRUD de usuarios

El frontend utiliza estos endpoints del backend:

```http
GET     /usuarios
GET     /usuarios/:id
POST    /usuarios
PUT     /usuarios/:id
DELETE  /usuarios/:id
```

### Campos del usuario

```json
{
  "_id": "id_de_mongodb",
  "nombre": "Usuario Prueba",
  "correo": "usuario@email.com",
  "clave": "123456"
}
```

En la interfaz no se muestra la contraseña en el detalle ni en el listado.

---

## Servicios principales

### Reservas

Archivo:

```txt
src/servicios/reservasServicio.js
```

Funciones:

```js
listarReservas()
obtenerDetalleReserva(id)
crearReserva(datos)
actualizarReserva(id, datos)
eliminarReserva(id)
```

### Usuarios

Archivo:

```txt
src/servicios/usuariosServicio.js
```

Funciones:

```js
listarUsuarios()
obtenerDetalleUsuario(id)
crearUsuario(datos)
actualizarUsuario(id, datos)
eliminarUsuario(id)
```

### Autenticación

Archivo:

```txt
src/servicios/authServicio.js
```

Función:

```js
loginUsuario(credenciales)
```

---

## Componentes reutilizables

### `Boton.jsx`

Componente reutilizable para botones primarios, secundarios y de peligro.

### `Campo.jsx`

Componente reutilizable para inputs con label, error, placeholder y estilos consistentes.

### `Layout.jsx`

Estructura base de la aplicación.

### `Cabecera.jsx`

Menú superior con enlaces dinámicos según el estado de autenticación.

### `RutaProtegida.jsx`

Componente que evita acceder a rutas privadas si el usuario no inició sesión.

---

## Flujo principal del sistema

1. El usuario entra al sistema.
2. Puede ver el listado y detalle de reservas de forma pública.
3. Para crear, editar o eliminar reservas debe iniciar sesión.
4. Al iniciar sesión, el backend devuelve un token JWT.
5. El token se guarda en el navegador.
6. Las peticiones protegidas envían automáticamente el token.
7. El usuario autenticado puede gestionar reservas y usuarios.

---

## Validaciones implementadas en el frontend

### Reservas

- Lugar obligatorio.
- Solicitante obligatorio.
- Fecha de inicio obligatoria.
- Fecha de finalización obligatoria.
- La fecha final no puede ser anterior a la fecha inicial.

### Usuarios

- Nombre obligatorio.
- Correo obligatorio.
- Formato de correo válido.
- Contraseña obligatoria.
- Confirmación de contraseña obligatoria.
- Ambas contraseñas deben coincidir.

---

## Alertas visuales

El proyecto utiliza SweetAlert2 para:

- Login exitoso.
- Error de login.
- Creación exitosa.
- Edición exitosa.
- Confirmación antes de eliminar.
- Errores de conexión.
- Formularios incompletos.

---

## Notas importantes sobre seguridad

El frontend ya protege rutas mediante `RutaProtegida`, pero eso no reemplaza la seguridad del backend.

Se recomienda mejorar el backend con:

- Encriptar contraseñas con `bcrypt`.
- No devolver el campo `clave` en `GET /usuarios`.
- Proteger `PUT /usuarios/:id`.
- Proteger `DELETE /usuarios/:id`.
- Proteger `POST /reservas`.
- Proteger `PUT /reservas/:id`.
- Proteger `DELETE /reservas/:id`.
- Manejar correctamente credenciales inválidas en login.
- Validar correo único al crear usuarios.
- Agregar validaciones con Zod o middleware equivalente.

---

## Posibles errores comunes

### El frontend no conecta con el backend

Verificar `.env`:

```env
VITE_API_URL=http://localhost:3003
```

Verificar que el backend esté levantado:

```bash
npm run dev
```

---

### Error de autorización al crear usuario

Verificar:

- Que se haya iniciado sesión.
- Que exista token en `localStorage`.
- Que `api.js` tenga configurado el interceptor de JWT.
- Que el backend valide correctamente el token.

---

### No aparecen reservas o usuarios

Puede significar que la base de datos está vacía.

Crear registros desde el formulario o probar primero con Postman, Insomnia o Thunder Client.

---

## Estado actual del frontend

Actualmente el frontend incluye:

- Interfaz base con Tailwind CSS.
- Página de inicio.
- Login con JWT.
- Rutas protegidas.
- CRUD visual completo de reservas.
- CRUD visual completo de usuarios.
- Validaciones básicas.
- Alertas con SweetAlert2.
- Servicios separados para API.
- Componentes reutilizables.

---

## Próximas mejoras recomendadas

- Mejorar seguridad del backend.
- Encriptar contraseñas.
- Agregar roles de usuario.
- Agregar paginación.
- Agregar buscador de reservas.
- Agregar buscador de usuarios.
- Agregar filtros por fecha.
- Agregar estados reales de reserva.
- Agregar dashboard inicial con métricas.
- Evitar eliminar el usuario actualmente autenticado.
- Mejorar manejo de expiración del token.
- Agregar modo oscuro.
- Agregar pruebas básicas.

---

## Autor

Proyecto frontend desarrollado como parte de una integración con backend Express + MongoDB para gestión de reservas y usuarios.