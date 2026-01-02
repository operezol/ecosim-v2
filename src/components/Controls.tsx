import { Play, Pause, RotateCcw, Settings } from 'lucide-react'
import { useSimulationStore } from '../store/useSimulationStore'

export default function Controls() {
  const { 
    isRunning, 
    config, 
    toggleSimulation, 
    resetSimulation,
    updateConfig 
  } = useSimulationStore()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Settings className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Controls</h2>
      </div>

      <div className="flex gap-3">
        <button
          onClick={toggleSimulation}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
        >
          {isRunning ? (
            <>
              <Pause className="w-5 h-5" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              Start
            </>
          )}
        </button>
        
        <button
          onClick={resetSimulation}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          Reset
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Rain Intensity: {config.rainIntensity}
          </label>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={config.rainIntensity}
            onChange={(e) => updateConfig({ rainIntensity: Number(e.target.value) })}
            className="w-full"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Drops per rain event (10-30 recommended)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Rain Probability: {config.rainProbability}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={config.rainProbability}
            onChange={(e) => updateConfig({ rainProbability: Number(e.target.value) })}
            className="w-full"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Chance of rain per frame (20-40% recommended)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Grid Size: {config.gridSize} {config.gridSize > 100 && '⚠️ Slow'}
          </label>
          <input
            type="range"
            min="40"
            max="120"
            step="10"
            value={config.gridSize}
            onChange={(e) => updateConfig({ gridSize: Number(e.target.value) })}
            disabled={isRunning}
            className="w-full disabled:opacity-50"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {config.gridSize > 100 ? 'Warning: Large grids may be slow' : 'Stop simulation to change grid size'}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Smooth Radius: {config.smoothDepthRadius}
          </label>
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={config.smoothDepthRadius}
            onChange={(e) => updateConfig({ smoothDepthRadius: Number(e.target.value) })}
            disabled={isRunning}
            className="w-full disabled:opacity-50"
          />
        </div>
      </div>
    </div>
  )
}
