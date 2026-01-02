import { create } from 'zustand'
import type { Cell, SimulationConfig, SimulationStats } from '../types/simulation'

interface SimulationState {
  board: Cell[][]
  config: SimulationConfig
  stats: SimulationStats
  isRunning: boolean
  isPaused: boolean
  
  initializeBoard: () => void
  smoothTerrain: () => void
  applyRain: () => void
  simulateWaterFlow: () => void
  updateStats: () => void
  toggleSimulation: () => void
  resetSimulation: () => void
  updateConfig: (config: Partial<SimulationConfig>) => void
}

const createEmptyBoard = (size: number): Cell[][] => {
  const board: Cell[][] = []
  for (let i = 0; i < size; i++) {
    const row: Cell[] = []
    for (let j = 0; j < size; j++) {
      // Profundidad 0-255 (0 = valle profundo/oscuro, 255 = montaña alta/clara)
      row.push({
        depth: Math.floor(Math.random() * 256),
        waterLevel: 0
      })
    }
    board.push(row)
  }
  return board
}

const getSurroundingCoords = (
  i: number,
  j: number,
  board: Cell[][],
  radius: number
): { x: number; y: number }[] => {
  const coords: { x: number; y: number }[] = []
  for (let x = i - radius; x <= i + radius; x++) {
    for (let y = j - radius; y <= j + radius; y++) {
      if (x >= 0 && x < board.length && y >= 0 && y < board[x].length) {
        coords.push({ x, y })
      }
    }
  }
  return coords
}

export const useSimulationStore = create<SimulationState>((set, get) => ({
  board: [],
  config: {
    gridSize: 80,
    smoothDepthLevel: 1,
    smoothDepthRadius: 2,
    rainIntensity: 20,
    rainProbability: 30,
    simulationSpeed: 1
  },
  stats: {
    iterations: 0,
    totalWater: 0,
    averageDepth: 0,
    waterCoverage: 0
  },
  isRunning: false,
  isPaused: false,

  initializeBoard: () => {
    const { config } = get()
    const board = createEmptyBoard(config.gridSize)
    set({ board })
    
    for (let i = 0; i < config.smoothDepthLevel; i++) {
      get().smoothTerrain()
    }
    
    get().updateStats()
  },

  smoothTerrain: () => {
    const { board, config } = get()
    const newBoard = board.map(row => row.map(cell => ({ ...cell })))
    
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {
        const coords = getSurroundingCoords(i, j, board, config.smoothDepthRadius)
        const avgDepth = coords.reduce((sum, { x, y }) => sum + board[x][y].depth, 0) / coords.length
        newBoard[i][j].depth = Math.round(avgDepth)
      }
    }
    
    set({ board: newBoard })
  },

  applyRain: () => {
    const { board, config } = get()
    
    // Probabilidad de que llueva en este frame (configurable)
    const rainProbability = config.rainProbability / 100
    const isRaining = Math.random() < rainProbability
    
    if (!isRaining) return // No llueve en este frame
    
    const newBoard = board.map(row => row.map(cell => ({ ...cell })))
    
    // Cuando llueve, caen gotas aleatorias según la intensidad
    for (let i = 0; i < config.rainIntensity; i++) {
      const x = Math.floor(Math.random() * config.gridSize)
      const y = Math.floor(Math.random() * config.gridSize)
      newBoard[x][y].waterLevel += 1
    }
    
    set({ board: newBoard })
  },

  simulateWaterFlow: () => {
    const { board } = get()
    const size = board.length
    
    // Crear copia del tablero para acumular cambios
    const waterDeltas: number[][] = Array(size).fill(0).map(() => Array(size).fill(0))
    
    // Procesar cada celda
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        const currentWater = board[i][j].waterLevel
        if (currentWater <= 0.01) continue
        
        const currentDepth = board[i][j].depth
        const currentTotalHeight = currentDepth + currentWater
        
        // Vecinos directos (4-way)
        const neighbors = [
          { x: i - 1, y: j },
          { x: i + 1, y: j },
          { x: i, y: j - 1 },
          { x: i, y: j + 1 }
        ].filter(n => n.x >= 0 && n.x < size && n.y >= 0 && n.y < size)
        
        // Encontrar vecinos con altura total menor (donde puede fluir el agua)
        const lowerNeighbors = neighbors
          .map(n => {
            const neighborDepth = board[n.x][n.y].depth
            const neighborWater = board[n.x][n.y].waterLevel
            const neighborTotalHeight = neighborDepth + neighborWater
            const heightDiff = currentTotalHeight - neighborTotalHeight
            
            return {
              x: n.x,
              y: n.y,
              heightDiff: heightDiff
            }
          })
          .filter(n => n.heightDiff > 0.01) // Solo vecinos más bajos
        
        if (lowerNeighbors.length > 0) {
          // Fluir 1 unidad de agua por iteración a cada vecino más bajo
          // Esto simula el flujo gradual y realista
          lowerNeighbors.forEach(n => {
            // Transferir agua proporcional a la diferencia de altura
            const flowAmount = Math.min(
              1, // Máximo 1 unidad por frame por vecino
              currentWater / lowerNeighbors.length, // No transferir más agua de la disponible
              n.heightDiff // No transferir más de lo necesario para nivelar
            )
            
            if (flowAmount > 0.01) {
              waterDeltas[i][j] -= flowAmount
              waterDeltas[n.x][n.y] += flowAmount
            }
          })
        }
      }
    }
    
    // Aplicar todos los cambios
    const newBoard = board.map((row, i) => 
      row.map((cell, j) => ({
        ...cell,
        waterLevel: Math.max(0, cell.waterLevel + waterDeltas[i][j])
      }))
    )
    
    set({ board: newBoard })
  },

  updateStats: () => {
    const { board, stats } = get()
    let totalWater = 0
    let totalDepth = 0
    let waterCells = 0
    
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {
        totalWater += board[i][j].waterLevel
        totalDepth += board[i][j].depth
        if (board[i][j].waterLevel > 0) waterCells++
      }
    }
    
    const totalCells = board.length * board.length
    
    set({
      stats: {
        iterations: stats.iterations + 1,
        totalWater,
        averageDepth: totalDepth / totalCells,
        waterCoverage: (waterCells / totalCells) * 100
      }
    })
  },

  toggleSimulation: () => {
    set(state => ({ 
      isRunning: !state.isRunning,
      isPaused: state.isRunning ? true : false
    }))
  },

  resetSimulation: () => {
    set({
      stats: {
        iterations: 0,
        totalWater: 0,
        averageDepth: 0,
        waterCoverage: 0
      },
      isRunning: false,
      isPaused: false
    })
    get().initializeBoard()
  },

  updateConfig: (newConfig: Partial<SimulationConfig>) => {
    set(state => ({
      config: { ...state.config, ...newConfig }
    }))
  }
}))
