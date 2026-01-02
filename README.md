# 🌊 EcoSim v2 - Ecosystem Water Simulation

[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A modern, interactive terrain and water flow simulation built with React 18, TypeScript, and HTML5 Canvas. Watch as rain falls on procedurally generated terrain and water flows realistically following the laws of physics.

![EcoSim v2 Demo](./screenshot.png)

## ✨ Features

### 🌍 Realistic Physics Simulation
- **Terrain Generation** - Procedurally generated heightmaps with smoothing
- **Water Flow** - Realistic water physics based on terrain depth
- **Rain System** - Configurable rainfall intensity
- **Real-time Rendering** - Smooth 60 FPS canvas rendering

### 🎮 Interactive Controls
- **Play/Pause** - Control simulation execution
- **Reset** - Generate new terrain and restart
- **Rain Intensity** - Adjust rainfall from 0 to 5000 drops/frame
- **Grid Size** - Configure simulation resolution (50-150)
- **Smooth Radius** - Control terrain smoothing (1-5)

### 📊 Live Statistics
- **Iterations** - Total simulation frames
- **Total Water** - Cumulative water in the system
- **Average Depth** - Mean terrain elevation
- **Water Coverage** - Percentage of cells with water

### 🎨 Modern UI
- **Responsive Design** - Works on all screen sizes
- **Dark Mode Ready** - Beautiful dark theme support
- **Real-time Stats** - Live updating metrics
- **Smooth Animations** - Polished user experience

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or higher
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/operezol/ecosim-v2.git
cd ecosim-v2

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the simulation!

### Build for Production

```bash
# Build the app
pnpm build

# Preview production build
pnpm preview
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management
- **HTML5 Canvas** - High-performance rendering
- **Lucide React** - Beautiful icons

## 📁 Project Structure

```
ecosim-v2/
├── src/
│   ├── components/
│   │   ├── SimulationCanvas.tsx  # Canvas renderer
│   │   ├── Controls.tsx          # Simulation controls
│   │   └── Stats.tsx             # Statistics display
│   ├── store/
│   │   └── useSimulationStore.ts # Zustand state management
│   ├── types/
│   │   └── simulation.ts         # TypeScript types
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # Entry point
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── vite.config.ts                # Vite configuration
├── tailwind.config.js            # Tailwind configuration
└── tsconfig.json                 # TypeScript configuration
```

## 🎯 How It Works

### Terrain Generation
1. **Random Heightmap** - Each cell gets a random depth (0-255)
2. **Smoothing Algorithm** - Averages surrounding cells to create natural terrain
3. **Configurable Radius** - Control smoothing intensity

### Water Physics
1. **Rain** - Random cells receive water each frame
2. **Flow Calculation** - Water flows from higher to lower elevations
3. **Level Distribution** - Water equalizes across connected areas
4. **Real-time Update** - Physics calculated every frame

### Rendering
- **Grayscale Terrain** - Darker = lower elevation
- **Blue Water** - Intensity based on water depth
- **Efficient Drawing** - Optimized canvas operations

## 🎮 Controls Guide

### Simulation Controls
- **Start/Pause** - Begin or pause the simulation
- **Reset** - Generate new terrain and clear water

### Configuration
- **Rain Intensity** - How much rain falls per frame
  - 0 = No rain
  - 5000 = Heavy rainfall
- **Grid Size** - Simulation resolution
  - 50 = Fast, low detail
  - 150 = Slow, high detail
- **Smooth Radius** - Terrain smoothing
  - 1 = Rough terrain
  - 5 = Very smooth terrain

## 📊 Understanding the Stats

- **Iterations** - Number of simulation frames executed
- **Total Water** - Sum of all water in the system
- **Average Depth** - Mean terrain elevation (0-255)
- **Water Coverage** - % of grid cells containing water

## 🔮 Roadmap

### v2.1
- [ ] Multiple terrain presets (mountains, valleys, plains)
- [ ] Evaporation system
- [ ] Temperature simulation
- [ ] Save/load terrain configurations

### v2.2
- [ ] Plant growth based on water availability
- [ ] Animal agents that seek water
- [ ] Seasonal changes
- [ ] Day/night cycle

### v3.0
- [ ] 3D visualization option
- [ ] Erosion simulation
- [ ] River formation over time
- [ ] Climate zones

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT © Oriol Pérez Olivares

## 👤 Author

**Oriol Pérez Olivares**

- GitHub: [@operezol](https://github.com/operezol)
- Email: oriolperezolivares@gmail.com

## 🙏 Acknowledgments

- Inspired by the original EcoSim project
- Water physics based on real-world fluid dynamics
- Icons by [Lucide](https://lucide.dev/)

## 📚 Learn More

This simulation demonstrates:
- **Procedural Generation** - Creating realistic terrain algorithmically
- **Physics Simulation** - Modeling water flow behavior
- **Canvas Optimization** - Efficient rendering techniques
- **State Management** - Using Zustand for complex state
- **TypeScript** - Type-safe development practices

---

<div align="center">
Watch nature unfold, one drop at a time! 🌊✨
</div>
