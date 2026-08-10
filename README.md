# 🌌 Futuristic Interactive 404 Experience

A high-performance, standalone React & Vite web application featuring a 3D animated cosmic core entity with dynamic spring physics, custom interactive particle tentacles, glassmorphism UI components, and a space error page architecture.

![React](https://img.shields.io/badge/React-18.3-cyan.svg)
![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)
![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen.svg)

---

## ✨ Highlights & Features

- **Integrated Animated Core as '0'**: The center "0" of the `404` composition is replaced by an interactive 3D animated cosmic orb featuring:
  - Cyan glowing central core with dual illuminated eye points.
  - 3 rotating 3D glass orbital rings with continuous 3D rotation angles.
  - Outer transparent glass sphere shell with soft ambient aura lighting.
- **360-Degree Radial Beaded Tentacles**: 8 radial tentacle arms composed of 3D spherical gradient lavender circles (`[10px, 18px, 28px, 18px, 9px]`).
- **Interactive Cursor Physics**:
  - Physics-driven spring acceleration, velocity, and damping per tentacle node.
  - Tentacle striking motion that smoothly curves toward user cursor pauses.
  - 3D core perspective tilt and eye-tracking following cursor movement.
- **Glassmorphism Action Button**: Translucent glass button with rocket icon, purple glow highlights, upward lift on hover, and rightward sliding arrow.
- **Light & Dark Mode**: Top-right capsule switch for seamless Theme switching with persistent `localStorage` preference.
- **Zero Scrollbars & Locked Viewport**: Full-screen 100vw × 100vh layout with zero page scrollbars, zero horizontal shift, and zero external branding.
- **Cosmic Starfield**: 80-particle randomized twinkling star background.
- **Accessibility & Motion Preference**: Built-in support for `@media (prefers-reduced-motion: reduce)`.

---

## 🛠️ Technology Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Routing**: [React Router DOM v6](https://reactrouter.com/)
- **Styling**: Modern Vanilla CSS, CSS 3D Transforms & Keyframe Animations
- **Physics**: Custom Spring Dynamics Loop (`requestAnimationFrame`)

---

## 📂 Project Architecture

```
nimi-404-app/
├── public/
├── src/
│   ├── components/
│   │   ├── NimiCore/
│   │   │   ├── NimiCore.jsx       # 3D core orb & tentacle spring physics engine
│   │   │   └── NimiCore.css       # 3D transforms, glass shell & spherical gradients
│   │   ├── StarBackground/
│   │   │   ├── StarBackground.jsx # Randomized twinkling cosmic starfield
│   │   │   └── StarBackground.css # Pulsing star keyframe animations
│   │   ├── Button/
│   │   │   ├── Button.jsx         # Translucent glassmorphism button component
│   │   │   └── Button.css         # Glow, hover lift & arrow slide transitions
│   │   └── ThemeToggle/
│   │       ├── ThemeToggle.jsx    # Capsule theme toggle button
│   │       └── ThemeToggle.css    # Frosted glass toggle styling
│   ├── layouts/
│   │   └── MainLayout.jsx         # Full-bleed viewport container with ambient vignette
│   ├── pages/
│   │   ├── Home.jsx               # Main application entry route
│   │   ├── NotFound.jsx           # 404 Error Page with 4-[NIMI]-4 composition
│   │   ├── Home.css
│   │   └── NotFound.css           # Composition spacing, neon 4 styling & text rules
│   ├── styles/
│   │   ├── global.css             # Viewport lock, resets & scrollbar removal
│   │   └── variables.css          # Design system color tokens & light/dark theme variables
│   ├── App.jsx                    # React Router configuration
│   └── main.jsx                   # React root entry mount
├── index.html                     # HTML root template
├── package.json                   # Dependencies & scripts
└── vite.config.js                 # Vite server configuration
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v16+ recommended) installed.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/shobhit-pixel/404.git
   cd 404
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

4. **Build for Production**:
   ```bash
   npm run build
   ```
   Production assets will be generated in the `dist/` directory.

5. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## 🧩 Component Architecture

### `<NimiCore />`
The core visual engine of the application. It accepts configurable properties:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `coreSize` | `number` | `110` | Diameter of the central 3D core in pixels |
| `numLegs` | `number` | `8` | Number of radial tentacle arms radiating from center |
| `segmentsPerLeg` | `number` | `5` | Beaded circles per tentacle arm |
| `accentColor` | `string` | `'#00E5FF'` | Primary glow color for cyan orb and eyes |
| `secondaryColor` | `string` | `'#9E7AFF'` | Lavender color for 3D tentacle circles |
| `interactive` | `boolean` | `true` | Enables mouse tracking, eye movement, and tentacle spring strikes |
| `scale` | `number` | `1` | Proportional scaling factor for responsive layouts |

### `<StarBackground />`
Generates a randomized starfield with individual twinkle durations, sizes, and delays.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | `80` | Total number of background star particles |

### `<Button />`
A glassmorphism action button with built-in React Router navigation support.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `to` | `string` | `'/'` | Target route path for navigation |
| `children` | `ReactNode` | `'GO TO MAIN SITE'` | Button label text |

---

## 🧮 Physics & Mathematics

- **Spring Force Equation**:
  $$F_{\text{spring}} = -k \cdot (x - x_{\text{target}}) - c \cdot v$$
  where $k$ is stiffness, $c$ is damping, and $v$ is velocity.
- **Tentacle Sinusoidal Wave Distortion**:
  When a tentacle arm strikes toward the cursor, each segment node position is modulated by a sine wave:
  $$x_{\text{target}} = x_{\text{mouse}} \cdot \alpha + \text{perp}_x \cdot \sin(\alpha \cdot \pi) \cdot 55 \cdot \text{side}$$
  where $\alpha = \frac{\text{segmentIndex}}{\text{totalSegments}}$.
- **Two-Layer Rendering Architecture**:
  Decouples JS spring position updates (`translate3d`) from CSS keyframe pulse animations (`scale`) to prevent transform collision or node flickering.

---

## 👨‍💻 Creator & Developer

Designed and developed by **Shobhit** (`shobhit-pixel`).

- **GitHub**: [@shobhit-pixel](https://github.com/shobhit-pixel)
- **Email**: [formailshobhit@gmail.com](mailto:formailshobhit@gmail.com)
- **Instagram**: [@shobhit_k_tripathi](https://instagram.com/shobhit_k_tripathi)
