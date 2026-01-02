import { useEffect, useRef } from 'react'
import { useSimulationStore } from '../store/useSimulationStore'

export default function SimulationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { board, isRunning, isPaused, applyRain, simulateWaterFlow, updateStats } = useSimulationStore()
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || board.length === 0) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const cellSize = Math.floor(canvas.width / board.length)
    
    // Optimización: usar ImageData para renderizado más rápido
    const imageData = ctx.createImageData(canvas.width, canvas.height)
    const data = imageData.data
    
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {
        const cell = board[i][j]
        
        // Profundidad: 0-255 (0 = valle oscuro, 255 = montaña clara)
        let r, g, b
        
        if (cell.waterLevel > 0) {
          // Zonas con agua: mostrar en azul
          // Altura total = depth + waterLevel
          const totalHeight = Math.min(255, cell.depth + cell.waterLevel)
          r = totalHeight
          g = totalHeight  
          b = 255 // Azul para indicar agua
        } else {
          // Zonas sin agua: mostrar en escala de grises según profundidad
          const gray = Math.floor(cell.depth)
          r = g = b = gray
        }
        
        // Dibujar el cuadrado de cellSize x cellSize
        for (let dy = 0; dy < cellSize; dy++) {
          for (let dx = 0; dx < cellSize; dx++) {
            const px = j * cellSize + dx
            const py = i * cellSize + dy
            if (px < canvas.width && py < canvas.height) {
              const index = (py * canvas.width + px) * 4
              data[index] = r
              data[index + 1] = g
              data[index + 2] = b
              data[index + 3] = 255
            }
          }
        }
      }
    }
    
    ctx.putImageData(imageData, 0, 0)
  }, [board])

  useEffect(() => {
    if (!isRunning || isPaused) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      return
    }

    let frameCount = 0
    const simulate = () => {
      applyRain()
      simulateWaterFlow()
      
      // Solo actualizar stats cada 10 frames para mejor rendimiento
      frameCount++
      if (frameCount % 10 === 0) {
        updateStats()
      }
      
      animationFrameRef.current = requestAnimationFrame(simulate)
    }

    animationFrameRef.current = requestAnimationFrame(simulate)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [isRunning, isPaused, applyRain, simulateWaterFlow, updateStats])

  return (
    <div className="flex justify-center items-center p-4">
      <canvas
        ref={canvasRef}
        width={800}
        height={800}
        className="border-2 border-gray-300 dark:border-gray-700 rounded-lg shadow-lg"
      />
    </div>
  )
}
