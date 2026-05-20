'use client'

import GraficaAhorros from './GraficaAhorros'
import { BarChart3 } from 'lucide-react'

interface Props {
  userId: string
}

export default function VistaEstadisticas({ userId }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          📊 Estadísticas y Gráficas
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Visualiza tus datos financieros
        </p>
      </div>

      <GraficaAhorros userId={userId} />
    </div>
  )
}