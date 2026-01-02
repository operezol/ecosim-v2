import { useEffect } from 'react'
import SimulationCanvas from './components/SimulationCanvas'
import Controls from './components/Controls'
import Stats from './components/Stats'
import { useSimulationStore } from './store/useSimulationStore'

function App() {
  const { initializeBoard } = useSimulationStore()

  useEffect(() => {
    initializeBoard()
  }, [initializeBoard])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            🌊 EcoSim v2
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Realistic Ecosystem Water Simulation
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SimulationCanvas />
          </div>
          
          <div className="space-y-6">
            <Controls />
          </div>
        </div>

        <div className="mt-6">
          <Stats />
        </div>

        <footer className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>EcoSim v2 - Terrain & Water Flow Simulation © 2025</p>
        </footer>
      </div>
    </div>
  )
}

export default App
