'use client'

import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import ListaTransacciones from './ListaTransacciones'
import FormularioTransaccion from './FormularioTransaccion'

interface Props {
  userId: string
  onUpdate: () => void
}

export default function VistaTransacciones({ userId, onUpdate }: Props) {
  const [mostrarForm, setMostrarForm] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleSuccess = () => {
    setRefreshKey(prev => prev + 1) // Forzar re-render
    onUpdate() // Actualizar dashboard
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            💰 Mis Movimientos
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Historial completo de ingresos y gastos
          </p>
        </div>
        <button
          onClick={() => setMostrarForm(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Nuevo</span>
        </button>
      </div>

      <ListaTransacciones key={refreshKey} userId={userId} />

      {mostrarForm && (
        <FormularioTransaccion
          userId={userId}
          onClose={() => setMostrarForm(false)}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  )
}