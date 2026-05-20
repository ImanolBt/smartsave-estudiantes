'use client'

import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { Sparkles } from 'lucide-react'

interface Props {
  userId: string
}

interface Prediccion {
  tipo: 'consejo' | 'alerta' | 'felicitacion' | 'prediccion'
  icono: string
  mensaje: string
  color: string
}

export default function PrediccionIA({ userId }: Props) {
  const [predicciones, setPredicciones] = useState<Prediccion[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generarPredicciones()
  }, [userId])

  const generarPredicciones = async () => {
    try {
      // Cargar datos
      const transaccionesRef = collection(db, 'transacciones')
      const qTransacciones = query(transaccionesRef, where('userId', '==', userId))
      const transaccionesSnapshot = await getDocs(qTransacciones)

      const metasRef = collection(db, 'metas')
      const qMetas = query(metasRef, where('userId', '==', userId), where('completada', '==', false))
      const metasSnapshot = await getDocs(qMetas)

      // Calcular estadísticas
      let totalIngresos = 0
      let totalGastos = 0
      const gastosPorCategoria: { [key: string]: number } = {}
      const transaccionesPorMes: { [key: string]: { ingresos: number; gastos: number } } = {}

      transaccionesSnapshot.forEach((doc) => {
        const data = doc.data()
        const monto = Number(data.monto)

        if (data.tipo === 'ingreso') {
          totalIngresos += monto
        } else {
          totalGastos += monto
          gastosPorCategoria[data.categoria] = (gastosPorCategoria[data.categoria] || 0) + monto
        }

        // Agrupar por mes
        const fecha = new Date(data.fecha)
        const mesKey = `${fecha.getFullYear()}-${fecha.getMonth()}`
        if (!transaccionesPorMes[mesKey]) {
          transaccionesPorMes[mesKey] = { ingresos: 0, gastos: 0 }
        }
        if (data.tipo === 'ingreso') {
          transaccionesPorMes[mesKey].ingresos += monto
        } else {
          transaccionesPorMes[mesKey].gastos += monto
        }
      })

      const balance = totalIngresos - totalGastos
      const prediccionesGeneradas: Prediccion[] = []

      // ALGORITMO 1: Análisis de balance
      if (balance >= 0) {
        prediccionesGeneradas.push({
          tipo: 'felicitacion',
          icono: '🎉',
          mensaje: `¡Excelente! Tu balance es positivo: $${balance.toFixed(2)}. Estás ahorrando bien.`,
          color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
        })
      } else {
        prediccionesGeneradas.push({
          tipo: 'alerta',
          icono: '⚠️',
          mensaje: `Alerta: Tus gastos superan tus ingresos en $${Math.abs(balance).toFixed(2)}. Intenta reducir gastos.`,
          color: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
        })
      }

      // ALGORITMO 2: Predicción de gastos futuros (promedio móvil)
      const meses = Object.keys(transaccionesPorMes).sort()
      if (meses.length >= 2) {
        const ultimos3Meses = meses.slice(-3)
        let sumaGastos = 0
        ultimos3Meses.forEach(mes => {
          sumaGastos += transaccionesPorMes[mes].gastos
        })
        const promedioGastos = sumaGastos / ultimos3Meses.length

        prediccionesGeneradas.push({
          tipo: 'prediccion',
          icono: '📈',
          mensaje: `Predicción: Basado en tus últimos ${ultimos3Meses.length} meses, tu gasto mensual promedio es $${promedioGastos.toFixed(2)}.`,
          color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
        })
      }

      // ALGORITMO 3: Categoría más gastada
      if (Object.keys(gastosPorCategoria).length > 0) {
        const categoriaMax = Object.entries(gastosPorCategoria).sort(([, a], [, b]) => b - a)[0]
        const porcentaje = ((categoriaMax[1] / totalGastos) * 100).toFixed(0)

        prediccionesGeneradas.push({
          tipo: 'consejo',
          icono: '💡',
          mensaje: `Consejo: Gastas ${porcentaje}% de tu dinero en ${categoriaMax[0]} ($${categoriaMax[1].toFixed(2)}). Considera reducir un 10% para ahorrar más.`,
          color: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
        })
      }

      // ALGORITMO 4: Proyección de metas
      if (metasSnapshot.size > 0 && meses.length >= 2) {
        metasSnapshot.forEach((doc) => {
          const meta = doc.data()
          const falta = meta.montoObjetivo - meta.montoActual

          // Calcular ahorro promedio mensual
          let ahorroTotal = 0
          meses.slice(-3).forEach(mes => {
            ahorroTotal += (transaccionesPorMes[mes].ingresos - transaccionesPorMes[mes].gastos)
          })
          const ahorroPromedio = ahorroTotal / Math.min(meses.length, 3)

          if (ahorroPromedio > 0) {
            const mesesNecesarios = Math.ceil(falta / ahorroPromedio)
            prediccionesGeneradas.push({
              tipo: 'prediccion',
              icono: '🎯',
              mensaje: `Meta "${meta.nombre}": Al ritmo actual de ahorro ($${ahorroPromedio.toFixed(2)}/mes), alcanzarás tu meta en ${mesesNecesarios} meses.`,
              color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800'
            })
          }
        })
      }

      // ALGORITMO 5: Regla 50/30/20
      if (totalIngresos > 0) {
        const porcentajeAhorro = ((balance / totalIngresos) * 100)
        
        if (porcentajeAhorro >= 20) {
          prediccionesGeneradas.push({
            tipo: 'felicitacion',
            icono: '⭐',
            mensaje: `¡Increíble! Estás ahorrando el ${porcentajeAhorro.toFixed(0)}% de tus ingresos. La regla 50/30/20 recomienda al menos 20%. ¡Lo estás logrando!`,
            color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
          })
        } else if (porcentajeAhorro > 0) {
          prediccionesGeneradas.push({
            tipo: 'consejo',
            icono: '💪',
            mensaje: `Estás ahorrando el ${porcentajeAhorro.toFixed(0)}% de tus ingresos. Intenta llegar al 20% (regla 50/30/20) para mejorar tu salud financiera.`,
            color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
          })
        }
      }

      setPredicciones(prediccionesGeneradas)
    } catch (error) {
      console.error('Error generando predicciones:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-12">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  if (predicciones.length === 0) {
    return (
      <div className="card text-center py-12">
        <Sparkles className="w-16 h-16 mx-auto mb-4 text-purple-600" />
        <p className="text-gray-500 dark:text-gray-400">
          Registra más transacciones para obtener predicciones personalizadas 🤖
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Análisis Inteligente
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Predicciones basadas en tus datos
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {predicciones.map((pred, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl border-2 ${pred.color} animate-fadeIn`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{pred.icono}</span>
              <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                {pred.mensaje}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}