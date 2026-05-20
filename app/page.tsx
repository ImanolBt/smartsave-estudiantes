'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { auth, db } from '@/lib/firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { 
  LogOut, 
  LayoutDashboard,
  TrendingUp, 
  Target,
  BarChart3,
  Sparkles,
  Award,
  BookOpen,
  Settings
} from 'lucide-react'
import VistaResumen from '@/components/VistaResumen'
import VistaTransacciones from '@/components/VistaTransacciones'
import VistaMetas from '@/components/VistaMetas'
import VistaEstadisticas from '@/components/VistaEstadisticas'
import VistaLogros from '@/components/VistaLogros'
import VistaEducacion from '@/components/VistaEducacion'

interface DashboardStats {
  totalIngresos: number
  totalGastos: number
  balance: number
  metasActivas: number
}

type Vista = 'resumen' | 'transacciones' | 'metas' | 'estadisticas' | 'logros' | 'educacion'

export default function Dashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [userName, setUserName] = useState('')
  const [userId, setUserId] = useState('')
  const [vistaActual, setVistaActual] = useState<Vista>('resumen')
  const [stats, setStats] = useState<DashboardStats>({
    totalIngresos: 0,
    totalGastos: 0,
    balance: 0,
    metasActivas: 0
  })

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserName(user.displayName || 'Usuario')
        setUserId(user.uid)
        await loadDashboardData(user.uid)
        setLoading(false)
      } else {
        router.push('/login')
      }
    })

    return () => unsubscribe()
  }, [router])

  const loadDashboardData = async (uid: string) => {
    try {
      const transaccionesRef = collection(db, 'transacciones')
      const qTransacciones = query(transaccionesRef, where('userId', '==', uid))
      const transaccionesSnapshot = await getDocs(qTransacciones)
      
      let ingresos = 0
      let gastos = 0
      
      transaccionesSnapshot.forEach((doc) => {
        const data = doc.data()
        if (data.tipo === 'ingreso') {
          ingresos += Number(data.monto)
        } else {
          gastos += Number(data.monto)
        }
      })

      const metasRef = collection(db, 'metas')
      const qMetas = query(metasRef, where('userId', '==', uid), where('completada', '==', false))
      const metasSnapshot = await getDocs(qMetas)

      setStats({
        totalIngresos: ingresos,
        totalGastos: gastos,
        balance: ingresos - gastos,
        metasActivas: metasSnapshot.size
      })
    } catch (error) {
      console.error('Error cargando datos:', error)
    }
  }

  const handleLogout = async () => {
    try {
      await signOut(auth)
      router.push('/')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

  const handleUpdate = () => {
    loadDashboardData(userId)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-500">
        <div className="spinner border-white border-t-transparent"></div>
      </div>
    )
  }

  const menuItems = [
    { id: 'resumen', label: 'Resumen', icon: LayoutDashboard, color: 'purple' },
    { id: 'transacciones', label: 'Movimientos', icon: TrendingUp, color: 'green' },
    { id: 'metas', label: 'Metas', icon: Target, color: 'yellow' },
    { id: 'estadisticas', label: 'Estadísticas', icon: BarChart3, color: 'blue' },
    { id: 'logros', label: 'Logros', icon: Award, color: 'pink' },
    { id: 'educacion', label: 'Aprende', icon: BookOpen, color: 'orange' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  SmartSave
                </h1>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                  ¡Hola, {userName}! 👋
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 md:px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline text-sm md:text-base">Salir</span>
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = vistaActual === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setVistaActual(item.id as Vista)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? `bg-${item.color}-500 text-white shadow-lg scale-105`
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                  style={isActive ? {
                    background: item.color === 'purple' ? 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' :
                               item.color === 'green' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' :
                               item.color === 'yellow' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' :
                               item.color === 'blue' ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' :
                               item.color === 'pink' ? 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)' :
                               'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
                  } : {}}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-8">
        {vistaActual === 'resumen' && (
          <VistaResumen userId={userId} stats={stats} onUpdate={handleUpdate} />
        )}
        {vistaActual === 'transacciones' && (
          <VistaTransacciones userId={userId} onUpdate={handleUpdate} />
        )}
        {vistaActual === 'metas' && (
          <VistaMetas userId={userId} onUpdate={handleUpdate} />
        )}
        {vistaActual === 'estadisticas' && (
          <VistaEstadisticas userId={userId} />
        )}
        {vistaActual === 'logros' && (
          <VistaLogros userId={userId} stats={stats} />
        )}
        {vistaActual === 'educacion' && (
          <VistaEducacion />
        )}
      </main>
    </div>
  )
}