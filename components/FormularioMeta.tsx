'use client'

import { useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { X } from 'lucide-react'
import { METAS_COMUNES } from '@/types'

interface Props {
  userId: string
  onClose: () => void
  onSuccess: () => void
}

export default function FormularioMeta({ userId, onClose, onSuccess }: Props) {
  const [nombre, setNombre] = useState('')
  const [montoObjetivo, setMontoObjetivo] = useState('')
  const [fechaLimite, setFechaLimite] = useState('')
  const [loading, setLoading] = useState(false)

  const handleMetaComun = (meta: { nombre: string; monto: number }) => {
    setNombre(meta.nombre)
    setMontoObjetivo(meta.monto.toString())
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!nombre || !montoObjetivo) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    try {
      setLoading(true)

      await addDoc(collection(db, 'metas'), {
        userId,
        nombre,
        montoObjetivo: Number(montoObjetivo),
        montoActual: 0,
        fechaLimite: fechaLimite || null,
        completada: false,
        createdAt: serverTimestamp()
      })

      alert('Meta creada exitosamente! 🎯')
      onSuccess()
      onClose()
    } catch (error) {
      console.error('Error creando meta:', error)
      alert('Error al crear la meta')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Nueva Meta de Ahorro
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Metas comunes */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Metas comunes (clic para seleccionar)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {METAS_COMUNES.map((meta) => (
              <button
                key={meta.nombre}
                type="button"
                onClick={() => handleMetaComun(meta)}
                className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl hover:shadow-lg transition-all text-left border-2 border-transparent hover:border-purple-300"
              >
                <div className="text-2xl mb-1">{meta.icono}</div>
                <p className="text-xs font-semibold text-gray-900 dark:text-white">
                  {meta.nombre}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  ${meta.monto}
                </p>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Nombre de la meta *
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="input-field"
              placeholder="Ej: Zapatillas Nike"
              required
            />
          </div>

          {/* Monto objetivo */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Monto objetivo ($) *
            </label>
            <input
              type="number"
              step="0.01"
              value={montoObjetivo}
              onChange={(e) => setMontoObjetivo(e.target.value)}
              className="input-field"
              placeholder="0.00"
              required
            />
          </div>

          {/* Fecha límite */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Fecha límite (opcional)
            </label>
            <input
              type="date"
              value={fechaLimite}
              onChange={(e) => setFechaLimite(e.target.value)}
              className="input-field"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-secondary"
            >
              {loading ? 'Creando...' : 'Crear Meta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}