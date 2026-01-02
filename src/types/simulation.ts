export interface Cell {
  depth: number
  waterLevel: number
}

export interface SimulationConfig {
  gridSize: number
  smoothDepthLevel: number
  smoothDepthRadius: number
  rainIntensity: number
  rainProbability: number
  simulationSpeed: number
}

export interface SimulationStats {
  iterations: number
  totalWater: number
  averageDepth: number
  waterCoverage: number
}
