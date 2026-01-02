import { Activity, Droplets, Mountain, Percent } from 'lucide-react'
import { useSimulationStore } from '../store/useSimulationStore'

export default function Stats() {
  const { stats } = useSimulationStore()

  const statCards = [
    {
      icon: Activity,
      label: 'Iterations',
      value: stats.iterations.toLocaleString(),
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      icon: Droplets,
      label: 'Total Water',
      value: stats.totalWater.toLocaleString(),
      color: 'text-cyan-600 dark:text-cyan-400'
    },
    {
      icon: Mountain,
      label: 'Avg Depth',
      value: stats.averageDepth.toFixed(1),
      color: 'text-green-600 dark:text-green-400'
    },
    {
      icon: Percent,
      label: 'Water Coverage',
      value: `${stats.waterCoverage.toFixed(1)}%`,
      color: 'text-purple-600 dark:text-purple-400'
    }
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {stat.label}
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  )
}
