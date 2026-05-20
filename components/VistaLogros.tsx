'use client'

import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { Award, Trophy, Star, Target, TrendingUp, Zap, Crown, Medal } from 'lucide-react'

interface Props {
  userId: string
  stats: {
    totalIngresos: number
    totalGastos: number
    balance: number
    metasActivas: number
  }
}

interface Logro {
  id: string
  nombre: string
  descripcion: string
  icono: any
  desbloqueado: boolean
  progreso?: number
  meta?: number
  color: string
}

export default function VistaLogros({ userId, stats }: Props) {
  const [logros, setLogros] = useState<Logro[]>([])
  const [nivel, setNivel] = useState(1)
  const [puntos, setPuntos] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    calcularLogros()
  }, [userId, stats])

  const calcularLogros = async () => {
    try {
      // Obtener datos para calcular logros
      const transaccionesRef = collection(db, 'transacciones')
      const qTransacciones = query(transaccionesRef, where('userId', '==', userId))
      const transaccionesSnapshot = await getDocs(qTransacciones)

      const metasRef = collection(db, 'metas')
      const qMetas = query(metasRef, where('userId', '==', userId))
      const metasSnapshot = await getDocs(qMetas)

      const metasCompletadas = metasSnapshot.docs.filter(doc => doc.data().completada).length
      const totalTransacciones = transaccionesSnapshot.size

      // Calcular puntos
      let puntosTotal = 0
      puntosTotal += totalTransacciones * 10 // 10 puntos por transacción
      puntosTotal += metasCompletadas * 100 // 100 puntos por meta completada
      puntosTotal += stats.balance > 0 ? 50 : 0 // 50 puntos si tiene balance positivo

      setPuntos(puntosTotal)

      // Calcular nivel
      const nivelCalculado = Math.floor(puntosTotal / 200) + 1
      setNivel(nivelCalculado)

      // Definir logros
      const todosLosLogros: Logro[] = [
        // Logros de inicio
        {
          id: 'primer_paso',
          nombre: 'Primer Paso',
          descripcion: 'Registra tu primera transacción',
          icono: Star,
          desbloqueado: totalTransacciones >= 1,
          progreso: totalTransacciones,
          meta: 1,
          color: 'bg-yellow-500'
        },
        {
          id: 'primera_meta',
          nombre: 'Soñador',
          descripcion: 'Crea tu primera meta de ahorro',
          icono: Target,
          desbloqueado: metasSnapshot.size >= 1,
          progreso: metasSnapshot.size,
          meta: 1,
          color: 'bg-blue-500'
        },
        
        // Logros de transacciones
        {
          id: 'registrador',
          nombre: 'Registrador',
          descripcion: 'Registra 10 transacciones',
          icono: TrendingUp,
          desbloqueado: totalTransacciones >= 10,
          progreso: totalTransacciones,
          meta: 10,
          color: 'bg-green-500'
        },
        {
          id: 'disciplinado',
          nombre: 'Disciplinado',
          descripcion: 'Registra 50 transacciones',
          icono: Zap,
          desbloqueado: totalTransacciones >= 50,
          progreso: totalTransacciones,
          meta: 50,
          color: 'bg-purple-500'
        },
        
        // Logros de metas
        {
          id: 'cumplidor',
          nombre: 'Cumplidor',
          descripcion: 'Completa tu primera meta',
          icono: Trophy,
          desbloqueado: metasCompletadas >= 1,
          progreso: metasCompletadas,
          meta: 1,
          color: 'bg-yellow-600'
        },
        {
          id: 'imparable',
          nombre: 'Imparable',
          descripcion: 'Completa 3 metas de ahorro',
          icono: Crown,
          desbloqueado: metasCompletadas >= 3,
          progreso: metasCompletadas,
          meta: 3,
          color: 'bg-pink-500'
        },
        
        // Logros de balance
        {
          id: 'equilibrado',
          nombre: 'Equilibrado',
          descripcion: 'Mantén un balance positivo',
          icono: Award,
          desbloqueado: stats.balance > 0,
          progreso: stats.balance > 0 ? 1 : 0,
          meta: 1,
          color: 'bg-green-600'
        },
        {
          id: 'ahorrador_100',
          nombre: 'Ahorrador $100',
          descripcion: 'Ahorra $100 en total',
          icono: Medal,
          desbloqueado: stats.balance >= 100,
          progreso: stats.balance,
          meta: 100,
          color: 'bg-blue-600'
        },
        {
          id: 'ahorrador_500',
          nombre: 'Ahorrador $500',
          descripcion: 'Ahorra $500 en total',
          icono: Trophy,
          desbloqueado: stats.balance >= 500,
          progreso: stats.balance,
          meta: 500,
          color: 'bg-purple-600'
        },
      ]

      setLogros(todosLosLogros)
    } catch (error) {
      console.error('Error calculando logros:', error)
    } finally {
      setLoading(false)
    }
  }

  const logrosDesbloqueados = logros.filter(l => l.desbloqueado).length
  const totalLogros = logros.length
  const porcentajeCompletado = (logrosDesbloqueados / totalLogros * 100).toFixed(0)

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-12">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          🏆 Mis Logros
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Desbloquea logros mientras usas SmartSave
        </p>
      </div>

      {/* Nivel y Puntos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white">
          <div className="flex items-center gap-3">
            <Crown className="w-12 h-12" />
            <div>
              <p className="text-sm opacity-90">Nivel</p>
              <p className="text-3xl font-bold">{nivel}</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
          <div className="flex items-center gap-3">
            <Star className="w-12 h-12" />
            <div>
              <p className="text-sm opacity-90">Puntos</p>
              <p className="text-3xl font-bold">{puntos}</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
          <div className="flex items-center gap-3">
            <Trophy className="w-12 h-12" />
            <div>
              <p className="text-sm opacity-90">Logros</p>
              <p className="text-3xl font-bold">{logrosDesbloqueados}/{totalLogros}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de progreso general */}
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-gray-900 dark:text-white">Progreso General</h3>
          <span className="text-sm font-semibold text-purple-600">{porcentajeCompletado}%</span>
        </div>
        <div className="progress-bar h-3">
          <div className="progress-fill" style={{ width: `${porcentajeCompletado}%` }} />
        </div>
      </div>

      {/* Lista de Logros */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {logros.map((logro) => {
          const Icon = logro.icono
          const progresoPorcentaje = logro.meta ? Math.min((logro.progreso! / logro.meta) * 100, 100) : 0

          return (
            <div
              key={logro.id}
              className={`card ${
                logro.desbloqueado 
                  ? 'border-2 border-yellow-400 shadow-lg' 
                  : 'opacity-60'
              } transition-all hover-lift`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 ${logro.color} rounded-xl ${!logro.desbloqueado && 'grayscale'}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                    {logro.nombre}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                    {logro.descripcion}
                  </p>
                  
                  {!logro.desbloqueado && logro.meta && (
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-500">
                          {logro.progreso}/{logro.meta}
                        </span>
                        <span className="font-semibold text-purple-600">
                          {progresoPorcentaje.toFixed(0)}%
                        </span>
                      </div>
                      <div className="progress-bar h-2">
                        <div className="progress-fill" style={{ width: `${progresoPorcentaje}%` }} />
                      </div>
                    </div>
                  )}

                  {logro.desbloqueado && (
                    <div className="flex items-center gap-2 text-yellow-600 text-sm font-semibold">
                      <Trophy className="w-4 h-4" />
                      ¡Desbloqueado!
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}