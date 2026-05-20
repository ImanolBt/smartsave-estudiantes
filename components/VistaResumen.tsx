'use client'

import { DollarSign, TrendingUp, TrendingDown, Target, Plus, Sparkles } from 'lucide-react'
import { useState } from 'react'
import FormularioTransaccion from './FormularioTransaccion'
import FormularioMeta from './FormularioMeta'
import PrediccionIA from './PrediccionIA'

interface Props {
  userId: string
  stats: {
    totalIngresos: number
    totalGastos: number
    balance: number
    metasActivas: number
  }
  onUpdate: () => void
}

export default function VistaResumen({ userId, stats, onUpdate }: Props) {
  const [mostrarFormTransaccion, setMostrarFormTransaccion] = useState(false)
  const [mostrarFormMeta, setMostrarFormMeta] = useState(false)

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <div className="flex items-center gap-4">
          <Sparkles className="w-12 h-12" />
          <div>
            <h2 className="text-2xl font-bold">¡Bienvenido! 🎉</h2>
            <p className="text-purple-100">Aquí está el resumen de tus finanzas</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Balance */}
        <div className="card hover-lift">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
            Balance Total
          </h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            ${stats.balance.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            {stats.balance >= 0 ? '¡Excelente! 💪' : 'Cuidado ⚠️'}
          </p>
        </div>

        {/* Ingresos */}
        <div className="card hover-lift">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
            Ingresos
          </h3>
          <p className="text-3xl font-bold text-green-600">
            ${stats.totalIngresos.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            Dinero recibido 💵
          </p>
        </div>

        {/* Gastos */}
        <div className="card hover-lift">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
            Gastos
          </h3>
          <p className="text-3xl font-bold text-red-600">
            ${stats.totalGastos.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            Dinero gastado 💸
          </p>
        </div>

        {/* Metas */}
        <div className="card hover-lift">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
              <Target className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
            Metas Activas
          </h3>
          <p className="text-3xl font-bold text-yellow-600">
            {stats.metasActivas}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            En progreso 🎯
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => setMostrarFormTransaccion(true)}
          className="card hover-lift cursor-pointer group text-left"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl group-hover:scale-110 transition-transform">
              <Plus className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                Registrar Movimiento
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Agrega un ingreso o gasto
              </p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setMostrarFormMeta(true)}
          className="card hover-lift cursor-pointer group text-left"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl group-hover:scale-110 transition-transform">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                Nueva Meta
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Define qué quieres ahorrar
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Predicciones */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          🤖 Análisis Inteligente
        </h2>
        <PrediccionIA userId={userId} />
      </div>

      {/* Modales */}
      {mostrarFormTransaccion && (
        <FormularioTransaccion
          userId={userId}
          onClose={() => setMostrarFormTransaccion(false)}
          onSuccess={() => {
            onUpdate()
            setMostrarFormTransaccion(false)
          }}
        />
      )}

      {mostrarFormMeta && (
        <FormularioMeta
          userId={userId}
          onClose={() => setMostrarFormMeta(false)}
          onSuccess={() => {
            onUpdate()
            setMostrarFormMeta(false)
          }}
        />
      )}
    </div>
  )
}