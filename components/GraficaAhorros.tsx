'use client'

import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp } from 'lucide-react'

interface Props {
  userId: string
}

export default function GraficaAhorros({ userId }: Props) {
  const [dataMensual, setDataMensual] = useState<any[]>([])
  const [dataCategorias, setDataCategorias] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#14b8a6', '#f97316']

  useEffect(() => {
    loadData()
  }, [userId])

  const loadData = async () => {
    try {
      const transaccionesRef = collection(db, 'transacciones')
      const q = query(transaccionesRef, where('userId', '==', userId))
      const snapshot = await getDocs(q)

      // Procesar datos por mes
      const porMes: { [key: string]: { ingresos: number; gastos: number } } = {}
      const porCategoria: { [key: string]: number } = {}

      snapshot.forEach((doc) => {
        const data = doc.data()
        const fecha = new Date(data.fecha)
        const mesKey = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`
        
        if (!porMes[mesKey]) {
          porMes[mesKey] = { ingresos: 0, gastos: 0 }
        }

        if (data.tipo === 'ingreso') {
          porMes[mesKey].ingresos += Number(data.monto)
        } else {
          porMes[mesKey].gastos += Number(data.monto)
          
          // Categorías solo de gastos
          const categoria = data.categoria.replace(/[^\w\s]/gi, '').trim()
          porCategoria[categoria] = (porCategoria[categoria] || 0) + Number(data.monto)
        }
      })

      // Convertir a arrays
      const mesesOrdenados = Object.keys(porMes).sort()
      const dataGrafica = mesesOrdenados.slice(-6).map(mes => {
        const [year, month] = mes.split('-')
        const nombreMes = new Date(parseInt(year), parseInt(month) - 1).toLocaleDateString('es', { month: 'short' })
        return {
          mes: nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1),
          ingresos: porMes[mes].ingresos,
          gastos: porMes[mes].gastos,
          ahorro: porMes[mes].ingresos - porMes[mes].gastos
        }
      })

      const dataPie = Object.entries(porCategoria)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 6)
        .map(([nombre, valor]) => ({ nombre, valor }))

      setDataMensual(dataGrafica)
      setDataCategorias(dataPie)
    } catch (error) {
      console.error('Error cargando datos para gráficas:', error)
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

  if (dataMensual.length === 0) {
    return (
      <div className="card text-center py-12">
        <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-500 dark:text-gray-400">
          Registra más transacciones para ver tus gráficas 📊
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Gráfica de Barras - Ingresos vs Gastos */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          📊 Ingresos vs Gastos (Últimos 6 meses)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dataMensual}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="ingresos" fill="#10b981" name="Ingresos" radius={[8, 8, 0, 0]} />
            <Bar dataKey="gastos" fill="#ef4444" name="Gastos" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfica Circular - Gastos por Categoría */}
      {dataCategorias.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            🥧 Distribución de Gastos por Categoría
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dataCategorias}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ nombre, percent }) => `${nombre} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="valor"
              >
                {dataCategorias.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => `$${value.toFixed(2)}`}
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}