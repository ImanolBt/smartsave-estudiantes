'use client'

import { useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { X } from 'lucide-react'
import { CATEGORIAS_INGRESO, CATEGORIAS_GASTO } from '@/types'

interface Props {
  userId: string
  onClose: () => void
  onSuccess: () => void
}

export default function FormularioTransaccion({ userId, onClose, onSuccess }: Props) {
  const [tipo, setTipo] = useState<'ingreso' | 'gasto'>('gasto')
  const [monto, setMonto] = useState('')
  const [categoria, setCategoria] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0])
  const [loading, setLoading] = useState(false)

  const categorias = tipo === 'ingreso' ? CATEGORIAS_INGRESO : CATEGORIAS_GASTO

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!monto || !categoria || !fecha) {
      alert('Por favor completa todos los campos')
      return
    }

    try {
      setLoading(true)

      await addDoc(collection(db, 'transacciones'), {
        userId,
        tipo,
        monto: Number(monto),
        categoria,
        descripcion: descripcion || `${tipo === 'ingreso' ? 'Ingreso' : 'Gasto'} en ${categoria}`,
        fecha,
        createdAt: serverTimestamp()
      })

      alert(`${tipo === 'ingreso' ? 'Ingreso' : 'Gasto'} registrado exitosamente! 🎉`)
      onSuccess() // Esto actualiza el padre
      onClose()
    } catch (error) {
      console.error('Error guardando transacción:', error)
      alert('Error al guardar la transacción')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Registrar Movimiento
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Tipo */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Tipo de movimiento
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setTipo('ingreso')
                  setCategoria('')
                }}
                className={`p-3 rounded-xl font-semibold transition-all ${
                  tipo === 'ingreso'
                    ? 'bg-green-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                💵 Ingreso
              </button>
              <button
                type="button"
                onClick={() => {
                  setTipo('gasto')
                  setCategoria('')
                }}
                className={`p-3 rounded-xl font-semibold transition-all ${
                  tipo === 'gasto'
                    ? 'bg-red-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                💸 Gasto
              </button>
            </div>
          </div>

          {/* Monto */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Monto ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              className="input-field"
              placeholder="0.00"
              required
            />
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Categoría
            </label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="input-field"
              required
            >
              <option value="">Selecciona una categoría</option>
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Descripción (opcional)
            </label>
            <input
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="input-field"
              placeholder="Ej: Almuerzo en el colegio"
            />
          </div>

          {/* Fecha */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Fecha
            </label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="input-field"
              required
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
              className="flex-1 btn-primary"
            >
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}