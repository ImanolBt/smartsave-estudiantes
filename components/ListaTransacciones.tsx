'use client'

import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, query, where, getDocs, deleteDoc, doc, orderBy } from 'firebase/firestore'
import { Trash2, TrendingUp, TrendingDown, Calendar } from 'lucide-react'

interface Transaccion {
  id: string
  tipo: 'ingreso' | 'gasto'
  monto: number
  categoria: string
  descripcion: string
  fecha: string
  userId: string
  createdAt: any
}

interface Props {
  userId: string
}

export default function ListaTransacciones({ userId }: Props) {
  const [transacciones, setTransacciones] = useState<Transaccion[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTransacciones()
  }, [userId])

  const loadTransacciones = async () => {
    try {
      setLoading(true)
      const transaccionesRef = collection(db, 'transacciones')
     const q = query(
  transaccionesRef,
  where('userId', '==', userId)
)
      const snapshot = await getDocs(q)
      
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Transaccion))
      
      setTransacciones(data)
    } catch (error) {
      console.error('Error cargando transacciones:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Seguro que quieres eliminar esta transacción?')) return

    try {
      await deleteDoc(doc(db, 'transacciones', id))
      // Recargar lista
      await loadTransacciones()
      alert('Transacción eliminada exitosamente')
    } catch (error) {
      console.error('Error eliminando transacción:', error)
      alert('Error al eliminar')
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

  if (transacciones.length === 0) {
    return (
      <div className="card text-center py-12">
        <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          Aún no tienes transacciones
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Registra tu primer ingreso o gasto para empezar
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {transacciones.map((transaccion) => (
        <div
          key={transaccion.id}
          className="card hover-lift flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${
              transaccion.tipo === 'ingreso' 
                ? 'bg-green-100 dark:bg-green-900/30' 
                : 'bg-red-100 dark:bg-red-900/30'
            }`}>
              {transaccion.tipo === 'ingreso' ? (
                <TrendingUp className="w-6 h-6 text-green-600" />
              ) : (
                <TrendingDown className="w-6 h-6 text-red-600" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg">{transaccion.categoria.split(' ')[0]}</span>
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {transaccion.categoria.split(' ').slice(1).join(' ')}
                </h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {transaccion.descripcion}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <Calendar className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-500">
                  {new Date(transaccion.fecha).toLocaleDateString('es-EC', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <p className={`text-2xl font-bold ${
              transaccion.tipo === 'ingreso' 
                ? 'text-green-600' 
                : 'text-red-600'
            }`}>
              {transaccion.tipo === 'ingreso' ? '+' : '-'}${transaccion.monto.toFixed(2)}
            </p>

            <button
              onClick={() => handleDelete(transaccion.id)}
              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}