export interface Transaccion {
  id?: string
  userId: string
  tipo: 'ingreso' | 'gasto'
  monto: number
  categoria: string
  descripcion: string
  fecha: string
  createdAt?: any
}

export interface MetaAhorro {
  id?: string
  userId: string
  nombre: string
  montoObjetivo: number
  montoActual: number
  fechaLimite?: string
  completada: boolean
  createdAt?: any
}

// Categorías de INGRESOS
export const CATEGORIAS_INGRESO = [
  '💵 Mesada/Semanada',
  '🎁 Regalos',
  '💼 Trabajitos',
  '📱 Ventas',
  '🏆 Premios/Concursos',
  '➕ Otros ingresos'
]

// Categorías de GASTOS
export const CATEGORIAS_GASTO = [
  '🍔 Comida/Snacks',
  '🚌 Transporte',
  '📱 Tecnología',
  '🎮 Entretenimiento',
  '📚 Útiles escolares',
  '👕 Ropa/Accesorios',
  '🎁 Regalos para otros',
  '⚽ Deportes/Hobbies',
  '💇 Cuidado personal',
  '❓ Otros gastos'
]

// Metas comunes predefinidas
export const METAS_COMUNES = [
  { nombre: 'Consola de videojuegos', monto: 400, icono: '🎮' },
  { nombre: 'Zapatillas deportivas', monto: 120, icono: '👟' },
  { nombre: 'Celular nuevo', monto: 600, icono: '📱' },
  { nombre: 'Tablet', monto: 350, icono: '📱' },
  { nombre: 'Bicicleta', monto: 300, icono: '🚴' },
  { nombre: 'Auriculares', monto: 80, icono: '🎧' },
  { nombre: 'Ropa nueva', monto: 150, icono: '👕' },
  { nombre: 'Viaje/Paseo', monto: 500, icono: '✈️' },
  { nombre: 'Computadora', monto: 800, icono: '💻' }
]