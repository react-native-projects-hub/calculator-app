# Calculator App — React Native + Expo

Una calculadora completamente funcional construida con **React Native** y **Expo**, enfocada en arquitectura limpia, hooks personalizados y composición de componentes.

---

## Capturas de pantalla

<img src="assets/screenshots/2.jpeg" width="200" />
<img src="assets/screenshots/1.jpeg" width="200" />


---
## Qué hace la app

Calculadora con tema oscuro que incluye las siguientes funcionalidades:

- **Operaciones básicas** — suma, resta, multiplicación y división
- **Botones utilitarios** — limpiar (`C`), cambiar signo (`+/-`), borrar último dígito (`del`)
- **Pantalla en tiempo real** — muestra la fórmula actual y el resultado al mismo tiempo
- **Manejo de casos extremos** — evita decimales duplicados, elimina ceros al inicio, muestra `Sin definir` al dividir por cero
- **Retroalimentación háptica** — vibración en cada pulsación de botón con `expo-haptics`
- **Pulido en Android** — el color de la barra de navegación coincide con el tema oscuro

---

## Conceptos practicados

### Arquitectura

| Concepto | Dónde |
|---|---|
| **Custom Hook** | `hooks/useCalculator.tsx` encapsula todo el estado y la lógica |
| **Composición de componentes** | Componentes reutilizables: `CalculatorButton` y `ThemeText` |
| **Separación de responsabilidades** | La capa de UI está desacoplada de la lógica de negocio |
| **TypeScript** | Completamente tipado: interfaces, enums y props tipadas |

### React / React Native

| Concepto | Detalle |
|---|---|
| `useState` | Controla la fórmula, el número actual y el número anterior |
| `useRef` | Guarda la última operación sin disparar re-renders |
| `useEffect` | Reacciona a cambios de número/fórmula para actualizar el display secundario |
| `Pressable` | Botón accesible con retroalimentación visual al presionar |
| `StyleSheet.create()` | Creación optimizada de objetos de estilos |
| Código específico por plataforma | Color de barra de navegación solo en Android con `expo-navigation-bar` |
| Manejo de área segura | El layout respeta muescas y la UI del sistema |

### Navegación (Expo Router)

Este proyecto usa **Expo Router** con enrutamiento basado en archivos (similar a Next.js):

```
app/
├── _layout.tsx   ← Layout raíz: estilos globales + StatusBar
└── index.tsx     ← Pantalla principal de la calculadora
```

### Estilos

- Tema oscuro con fondo negro, botones grises y acento naranja
- Colores centralizados en `constants/theme.ts`
- Tipografía monoespaciada para los números

---

## Estructura del proyecto

```
calculator-app/
├── app/
│   ├── _layout.tsx          # Layout raíz
│   └── index.tsx            # Pantalla de la calculadora
├── components/
│   ├── CalculatorButton.tsx # Botón con hápticos
│   └── ThemeText.tsx        # Variantes de tipografía (h1, h2)
├── hooks/
│   └── useCalculator.tsx    # Toda la lógica de la calculadora
├── constants/
│   └── theme.ts             # Colores y fuentes
├── styles/
│   └── global-styles.ts     # StyleSheet global
└── assets/                  # Íconos y splash screen
```

---

## Stack tecnológico

| Herramienta | Versión |
|---|---|
| React Native | 0.81.5 |
| Expo | ~54.0.33 |
| Expo Router | ~6.0.23 |
| React | 19.1.0 |
| TypeScript | ~5.9.2 |
| expo-haptics | ~15.0.8 |

---

## Cómo correrlo

### Requisitos previos

- [Node.js](https://nodejs.org/) 18+
- [Expo Go](https://expo.dev/go) en tu celular, **o** un emulador de Android/iOS

### Pasos

```bash
# 1. Clonar el repositorio
git clone <url-del-repo>
cd calculator-app

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npx expo start
```

Luego presiona:
- `a` — abrir en emulador Android
- `i` — abrir en simulador iOS
- Escanea el código QR con Expo Go desde tu celular

### Correr en dispositivo físico

Asegúrate de que tu celular y computadora estén en la **misma red Wi-Fi**, luego escanea el código QR que aparece en la terminal con la app Expo Go.
