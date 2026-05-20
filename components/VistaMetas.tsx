'use client'

import { useState, useEffect } from 'react'
import { Plus, Target } from 'lucide-react'
import { db } from '@/lib/firebase'
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore'
import TarjetaMeta from './TarjetaMeta'
import FormularioMeta from './FormularioMeta'
import { MetaAhorro } from '@/types'

interface Props {
  userId: string
  onUpdate: () => void
}

export default function VistaMetas({ userId, onUpdate }: Props) {
  const [mostrarForm, setMostrarForm] = useState(false)
  const [metas, setMetas] = useState<(MetaAhorro & { id: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    loadMetas()
  }, [userId, refreshKey])

  const loadMetas = async () => {
    try {
      setLoading(true)
      const metasRef = collection(db, 'metas')
   const q = query(
  metasRef,
  where('userId', '==', userId),
  where('completada', '==', false)
)
      const snapshot = await getDocs(q)
      
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as MetaAhorro & { id: string }))
      
      setMetas(data)
    } catch (error) {
      console.error('Error cargando metas:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSuccess = () => {
    setRefreshKey(prev => prev + 1)
    onUpdate()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            🎯 Mis Metas de Ahorro
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Alcanza tus objetivos financieros
          </p>
        </div>
        <button
          onClick={() => setMostrarForm(true)}
          className="btn-secondary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Nueva Meta</span>
        </button>
      </div>

      {loading ? (
        <div className="card">
          <div className="flex items-center justify-center py-12">
            <div className="spinner"></div>
          </div>
        </div>
      ) : metas.length === 0 ? (
        <div className="card text-center py-12">
          <Target className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            Aún no tienes metas
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Crea tu primera meta y empieza a ahorrar
          </p>
          <button onClick={() => setMostrarForm(true)} className="btn-secondary">
            Crear mi primera meta
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metas.map((meta) => (
            <TarjetaMeta key={meta.id} meta={meta} onUpdate={handleSuccess} />
          ))}
        </div>
      )}

      {mostrarForm && (
        <FormularioMeta
          userId={userId}
          onClose={() => setMostrarForm(false)}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  )
}