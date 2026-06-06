# Recipe Haven

Proyecto en React Native con Expo Go y backend local en Node/Express para gestionar usuarios, recetas y grupos.

## Estructura

- `backend/`
  - `package.json`: dependencias y scripts del servidor.
  - `db.json`: base de datos simple en JSON con usuarios, recetas y grupos.
  - `src/store.js`: utilidades para leer/escribir y ordenar datos.
  - `src/server.js`: API REST con login, registro y CRUD completo.
- `mobile/`
  - `package.json`: dependencias y scripts de Expo.
  - `app.json`: configuración de Expo.
  - `App.js`: orquestador principal con estado global, navegación y llamadas CRUD.
  - `src/api.js`: cliente HTTP para consumir la API del backend.
  - `src/theme.js`: colores, constantes de pantalla y helpers compartidos.
  - `src/styles.js`: estilos comunes de toda la interfaz.
  - `src/components.js`: componentes reutilizables de UI.
  - `src/screens.js`: pantallas completas de login, recetas, grupos y perfil.

## Qué cubre

- Registro e inicio de sesión.
- Edición y eliminación de perfil.
- CRUD de recetas con ingredientes, pasos, grupos y vista general/personal.
- CRUD de grupos.
- Validación de email duplicado en el registro y al editar perfil.
- Orden alfabético en recetas y grupos desde el backend.
- Eliminación de grupo con aviso de que las recetas perderán esa asociación.
- Eliminación de receta sin borrar el resto de grupos.
- Sin métricas de calorías, proteínas, carbohidratos ni grasas.
- Sin botón de compartir.

## Instalación

Instala las dependencias de cada carpeta por separado:

```powershell
cd backend
npm install

cd ..\mobile
npm install
```

## Cómo ejecutar

1. Arranca el backend:

```powershell
cd backend
npm run dev
```

2. En otra terminal, configura la URL de la API para tu teléfono o emulador:

```powershell
$env:EXPO_PUBLIC_API_URL="http://TU_IP_LOCAL:4000"
```

Si usas emulador Android, también puedes probar con `http://10.0.2.2:4000`.

3. Arranca Expo:

```powershell
cd mobile
npx expo start
```

4. Abre Expo Go en tu teléfono y escanea el QR.

## Nota importante

Como la app consume una API local, tu teléfono y tu PC deben estar en la misma red. Si el móvil no llega al backend, revisa la IP local de tu equipo y vuelve a ponerla en `EXPO_PUBLIC_API_URL`.
