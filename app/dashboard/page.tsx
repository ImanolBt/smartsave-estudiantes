'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { auth, db } from '@/lib/firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore'
import { 
  LogOut, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target,
  Plus,
  Sparkles
} from 'lucide-react'
import FormularioTransaccion from '@/components/FormularioTransaccion'
import FormularioMeta from '@/components/FormularioMeta'
import ListaTransacciones from '@/components/ListaTransacciones'
import TarjetaMeta from '@/components/TarjetaMeta'
import GraficaAhorros from '@/components/GraficaAhorros'
import PrediccionIA from '@/components/PrediccionIA'
import { MetaAhorro } from '@/types'

interface DashboardStats {
  totalIngresos: number
  totalGastos: number
  balance: number
  metasActivas: number
}

export default function Dashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [userName, setUserName] = useState('')
  const [userId, setUserId] = useState('')
  const [stats, setStats] = useState<DashboardStats>({
    totalIngresos: 0,
    totalGastos: 0,
    balance: 0,
    metasActivas: 0
  })
  const [mostrarFormTransaccion, setMostrarFormTransaccion] = useState(false)
  const [mostrarFormMeta, setMostrarFormMeta] = useState(false)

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
      // Cargar transacciones
      const transaccionesRef = collection(db, 'transacciones')
      const qTransacciones = query(
        transaccionesRef,
        where('userId', '==', uid)
      )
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

      // Cargar metas
      const metasRef = collection(db, 'metas')
      const qMetas = query(
        metasRef,
        where('userId', '==', uid),
        where('completada', '==', false)
      )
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

  const handleSuccess = () => {
    loadDashboardData(userId)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-500">
        <div className="spinner border-white border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  SmartSave
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  ¡Hola, {userName}! 👋
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Cerrar sesión</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Balance Total */}
          <div className="card hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                ${stats.balance.toFixed(2)}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Balance Total
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              {stats.balance >= 0 ? '¡Vas bien! 💪' : 'Cuidado con tus gastos ⚠️'}
            </p>
          </div>

          {/* Ingresos */}
          <div className="card hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-green-600">
                ${stats.totalIngresos.toFixed(2)}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Total Ingresos
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              Dinero recibido 💵
            </p>
          </div>

          {/* Gastos */}
          <div className="card hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
              <span className="text-2xl font-bold text-red-600">
                ${stats.totalGastos.toFixed(2)}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Total Gastos
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              Dinero gastado 💸
            </p>
          </div>

          {/* Metas Activas */}
          <div className="card hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
                <Target className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-2xl font-bold text-yellow-600">
                {stats.metasActivas}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Metas Activas
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              En progreso 🎯
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Registrar Transacción */}
          <div
            onClick={() => setMostrarFormTransaccion(true)}
            className="card hover-lift cursor-pointer group"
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
          </div>

          {/* Crear Meta */}
          <div
            onClick={() => setMostrarFormMeta(true)}
            className="card hover-lift cursor-pointer group"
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
          </div>
        </div>

        {/* Mensaje de bienvenida */}
        <div className="card text-center py-12 mb-8">
          <Sparkles className="w-16 h-16 mx-auto mb-4 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            ¡Bienvenido a SmartSave! 🎉
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Estás listo para empezar a ahorrar de forma inteligente. 
            Comienza registrando tus ingresos y gastos, luego crea tus metas de ahorro.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setMostrarFormTransaccion(true)}
              className="btn-primary flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Registrar mi primer movimiento
            </button>
            <button
              onClick={() => setMostrarFormMeta(true)}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <Target className="w-5 h-5" />
              Crear mi primera meta
            </button>
          </div>
        </div>

        {/* Lista de Transacciones y Metas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Transacciones */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-purple-600" />
              Mis Movimientos
            </h2>
            <ListaTransacciones userId={userId} />
          </div>

          {/* Metas */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Target className="w-6 h-6 text-yellow-600" />
              Mis Metas
            </h2>
            <MetasGrid userId={userId} onUpdate={handleSuccess} />
          </div>
        </div>

        {/* Gráficas y Predicciones */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Gráficas */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              📊 Mis Estadísticas
            </h2>
            <GraficaAhorros userId={userId} />
          </div>

          {/* Predicciones */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              🤖 Análisis Inteligente
            </h2>
            <PrediccionIA userId={userId} />
          </div>
        </div>
      </main>

      {/* Modales */}
      {mostrarFormTransaccion && (
        <FormularioTransaccion
          userId={userId}
          onClose={() => setMostrarFormTransaccion(false)}
          onSuccess={handleSuccess}
        />
      )}

      {mostrarFormMeta && (
        <FormularioMeta
          userId={userId}
          onClose={() => setMostrarFormMeta(false)}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  )
}

// Componente para mostrar las metas
function MetasGrid({ userId, onUpdate }: { userId: string; onUpdate: () => void }) {
  const [metas, setMetas] = useState<(MetaAhorro & { id: string })[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMetas()
  }, [userId])

  const loadMetas = async () => {
    try {
      const metasRef = collection(db, 'metas')
      const q = query(
        metasRef,
        where('userId', '==', userId),
        where('completada', '==', false),
        orderBy('createdAt', 'desc')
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

  const handleUpdate = () => {
    loadMetas()
    onUpdate()
  }

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-8">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  if (metas.length === 0) {
    return (
      <div className="card text-center py-8">
        <p className="text-gray-500 dark:text-gray-400">
          Aún no tienes metas creadas 🎯
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
          Haz click en "Nueva Meta" para empezar
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {metas.map((meta) => (
        <TarjetaMeta key={meta.id} meta={meta} onUpdate={handleUpdate} />
      ))}
    </div>
  )
}