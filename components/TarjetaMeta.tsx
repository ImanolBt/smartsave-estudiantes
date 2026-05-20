'use client'

import { useState } from 'react'
import { db } from '@/lib/firebase'
import { doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { MetaAhorro } from '@/types'
import { Target, Trash2, DollarSign, Calendar, TrendingUp } from 'lucide-react'
import { format, differenceInDays } from 'date-fns'
import { es } from 'date-fns/locale'

interface Props {
  meta: MetaAhorro & { id: string }
  onUpdate: () => void
}

export default function TarjetaMeta({ meta, onUpdate }: Props) {
  const [mostrarAgregar, setMostrarAgregar] = useState(false)
  const [montoAgregar, setMontoAgregar] = useState('')
  const [loading, setLoading] = useState(false)

  const progreso = (meta.montoActual / meta.montoObjetivo) * 100
  const falta = meta.montoObjetivo - meta.montoActual

  const diasRestantes = meta.fechaLimite
    ? differenceInDays(new Date(meta.fechaLimite), new Date())
    : null

  const handleAgregarDinero = async () => {
    const monto = parseFloat(montoAgregar)
    if (!monto || monto <= 0) {
      alert('Ingresa un monto válido')
      return
    }

    setLoading(true)

    try {
      const nuevoMontoActual = meta.montoActual + monto
      const completada = nuevoMontoActual >= meta.montoObjetivo

      await updateDoc(doc(db, 'metas', meta.id), {
        montoActual: nuevoMontoActual,
        completada
      })

      setMontoAgregar('')
      setMostrarAgregar(false)
      onUpdate()

      if (completada) {
        alert('🎉 ¡Felicidades! ¡Completaste tu meta!')
      }
    } catch (error) {
      console.error('Error agregando dinero:', error)
      alert('Error al agregar dinero')
    } finally {
      setLoading(false)
    }
  }

  const handleEliminar = async () => {
    if (!confirm('¿Eliminar esta meta?')) return

    try {
      await deleteDoc(doc(db, 'metas', meta.id))
      onUpdate()
    } catch (error) {
      console.error('Error eliminando meta:', error)
      alert('Error al eliminar')
    }
  }

  return (
    <div className="card hover-lift group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
            <Target className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-lg">
              {meta.nombre}
            </h3>
            {meta.fechaLimite && diasRestantes !== null && (
              <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {diasRestantes > 0
                  ? `Faltan ${diasRestantes} días`
                  : diasRestantes === 0
                  ? '¡Hoy es el día!'
                  : `Venció hace ${Math.abs(diasRestantes)} días`}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={handleEliminar}
          className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-all"
        >
          <Trash2 className="w-4 h-4 text-red-600" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
            Progreso
          </span>
          <span className="text-sm font-bold text-purple-600">
            {progreso.toFixed(0)}%
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${Math.min(progreso, 100)}%` }}
          />
        </div>
      </div>

      {/* Amounts */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Ahorrado</p>
          <p className="text-xl font-bold text-green-600">
            ${meta.montoActual.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Objetivo</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">
            ${meta.montoObjetivo.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Falta */}
      {falta > 0 && (
        <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-xl mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Te falta ahorrar:
          </p>
          <p className="text-2xl font-bold text-purple-600">
            ${falta.toFixed(2)}
          </p>
        </div>
      )}

      {/* Agregar dinero */}
      {!mostrarAgregar ? (
        <button
          onClick={() => setMostrarAgregar(true)}
          className="w-full btn-success flex items-center justify-center gap-2"
        >
          <DollarSign className="w-5 h-5" />
          Agregar dinero
        </button>
      ) : (
        <div className="space-y-2">
          <input
            type="number"
            step="0.01"
            value={montoAgregar}
            onChange={(e) => setMontoAgregar(e.target.value)}
            className="input-field"
            placeholder="¿Cuánto vas a ahorrar?"
            autoFocus
          />
          <div className="flex gap-2">
            <button
              onClick={() => setMostrarAgregar(false)}
              className="flex-1 btn-outline"
            >
              Cancelar
            </button>
            <button
              onClick={handleAgregarDinero}
              disabled={loading}
              className="flex-1 btn-success"
            >
              {loading ? 'Guardando...' : 'Confirmar'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}