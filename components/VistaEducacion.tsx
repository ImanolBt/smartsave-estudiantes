'use client'

import { useState } from 'react'
import { BookOpen, Lightbulb, Target, DollarSign, TrendingUp, PiggyBank, Calculator, Award } from 'lucide-react'

export default function VistaEducacion() {
  const [leccionActual, setLeccionActual] = useState<string | null>(null)

  const lecciones = [
    {
      id: 'intro',
      titulo: '¿Qué es el ahorro?',
      icono: PiggyBank,
      color: 'bg-purple-500',
      contenido: `
        <h3 class="text-xl font-bold mb-4">💰 ¿Qué es el ahorro?</h3>
        <p class="mb-4">El ahorro es <strong>guardar dinero</strong> para el futuro en lugar de gastarlo todo de inmediato.</p>
        
        <h4 class="font-bold mt-6 mb-2">¿Por qué es importante?</h4>
        <ul class="list-disc list-inside space-y-2 mb-4">
          <li>Te permite comprar cosas que quieres sin pedir prestado</li>
          <li>Te da seguridad para emergencias</li>
          <li>Te enseña a planificar y ser paciente</li>
          <li>Te ayuda a alcanzar tus metas</li>
        </ul>

        <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl mt-4">
          <p class="text-sm"><strong>💡 Ejemplo:</strong> Si quieres unas zapatillas de $120 y ahorras $15 por semana, las tendrás en 8 semanas.</p>
        </div>
      `
    },
    {
      id: 'regla-50-30-20',
      titulo: 'Regla 50/30/20',
      icono: Calculator,
      color: 'bg-blue-500',
      contenido: `
        <h3 class="text-xl font-bold mb-4">📊 La Regla 50/30/20</h3>
        <p class="mb-4">Esta regla te ayuda a <strong>dividir tu dinero</strong> de forma inteligente:</p>
        
        <div class="space-y-4">
          <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl">
            <h4 class="font-bold text-green-700 dark:text-green-400 mb-2">50% - Necesidades</h4>
            <p class="text-sm">Cosas que DEBES comprar: comida, transporte, útiles escolares.</p>
          </div>

          <div class="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl">
            <h4 class="font-bold text-yellow-700 dark:text-yellow-400 mb-2">30% - Deseos</h4>
            <p class="text-sm">Cosas que QUIERES: videojuegos, salidas con amigos, ropa de marca.</p>
          </div>

          <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl">
            <h4 class="font-bold text-purple-700 dark:text-purple-400 mb-2">20% - Ahorro</h4>
            <p class="text-sm">Dinero que GUARDAS para el futuro o tus metas.</p>
          </div>
        </div>

        <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl mt-4">
          <p class="text-sm"><strong>💡 Ejemplo con $50:</strong></p>
          <p class="text-sm">• $25 para necesidades</p>
          <p class="text-sm">• $15 para lo que quieras</p>
          <p class="text-sm">• $10 para ahorrar</p>
        </div>
      `
    },
    {
      id: 'metas',
      titulo: 'Cómo crear metas',
      icono: Target,
      color: 'bg-yellow-500',
      contenido: `
        <h3 class="text-xl font-bold mb-4">🎯 Cómo crear metas SMART</h3>
        <p class="mb-4">Las mejores metas son <strong>específicas y alcanzables</strong>:</p>
        
        <div class="space-y-3">
          <div class="border-l-4 border-purple-500 pl-4">
            <h4 class="font-bold">S - Específica</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">No digas "ahorrar dinero", di "ahorrar para unas zapatillas Nike"</p>
          </div>

          <div class="border-l-4 border-blue-500 pl-4">
            <h4 class="font-bold">M - Medible</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Pon un número exacto: "$120 para las zapatillas"</p>
          </div>

          <div class="border-l-4 border-green-500 pl-4">
            <h4 class="font-bold">A - Alcanzable</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Que sea realista con tu mesada</p>
          </div>

          <div class="border-l-4 border-yellow-500 pl-4">
            <h4 class="font-bold">R - Relevante</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Que realmente lo quieras</p>
          </div>

          <div class="border-l-4 border-pink-500 pl-4">
            <h4 class="font-bold">T - Con tiempo</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Ponle una fecha límite: "en 2 meses"</p>
          </div>
        </div>

        <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl mt-4">
          <p class="text-sm"><strong>✅ Meta SMART perfecta:</strong></p>
          <p class="text-sm">"Ahorrar $120 para comprar zapatillas Nike Air Max en 2 meses, ahorrando $15 por semana de mi mesada"</p>
        </div>
      `
    },
    {
      id: 'interes',
      titulo: 'Interés compuesto',
      icono: TrendingUp,
      color: 'bg-green-500',
      contenido: `
        <h3 class="text-xl font-bold mb-4">📈 El poder del interés compuesto</h3>
        <p class="mb-4">Es cuando tu dinero <strong>genera más dinero</strong> con el tiempo.</p>
        
        <h4 class="font-bold mb-2">Imagina esto:</h4>
        <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl mb-4">
          <p class="text-sm mb-2">Ahorras <strong>$100</strong> en un banco que te da <strong>5% anual</strong>:</p>
          <ul class="list-disc list-inside space-y-1 text-sm">
            <li>Año 1: $100 + $5 = <strong>$105</strong></li>
            <li>Año 2: $105 + $5.25 = <strong>$110.25</strong></li>
            <li>Año 3: $110.25 + $5.51 = <strong>$115.76</strong></li>
            <li>Año 10: <strong>$162.89</strong> 🚀</li>
          </ul>
        </div>

        <div class="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl">
          <p class="text-sm"><strong>💡 La regla de oro:</strong> Mientras más temprano empieces a ahorrar, ¡más dinero tendrás!</p>
        </div>

        <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl mt-4">
          <p class="text-sm"><strong>🎯 Consejo:</strong> Si ahorras $10 por semana desde los 15 años hasta los 25 años (con 5% interés), ¡tendrías más de $6,600!</p>
        </div>
      `
    },
    {
      id: 'necesidad-vs-deseo',
      titulo: 'Necesidad vs Deseo',
      icono: Lightbulb,
      color: 'bg-pink-500',
      contenido: `
        <h3 class="text-xl font-bold mb-4">🤔 ¿Es necesidad o deseo?</h3>
        <p class="mb-4">Aprender a diferenciar te ayudará a <strong>ahorrar más dinero</strong>.</p>
        
        <div class="grid md:grid-cols-2 gap-4 mb-4">
          <div class="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl">
            <h4 class="font-bold text-red-700 dark:text-red-400 mb-2">❌ Necesidades</h4>
            <p class="text-sm mb-2">Cosas que DEBES tener para vivir:</p>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li>Comida</li>
              <li>Ropa básica</li>
              <li>Transporte al colegio</li>
              <li>Útiles escolares</li>
              <li>Medicinas</li>
            </ul>
          </div>

          <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
            <h4 class="font-bold text-blue-700 dark:text-blue-400 mb-2">💙 Deseos</h4>
            <p class="text-sm mb-2">Cosas que QUIERES pero no son urgentes:</p>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li>Videojuegos nuevos</li>
              <li>Zapatillas de marca</li>
              <li>Celular último modelo</li>
              <li>Salidas al cine</li>
              <li>Snacks y golosinas</li>
            </ul>
          </div>
        </div>

        <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl">
          <p class="text-sm mb-2"><strong>💡 Truco de los 24 horas:</strong></p>
          <p class="text-sm">Antes de comprar algo que QUIERES, espera 24 horas. Si todavía lo quieres al día siguiente, cómpralo. Muchas veces te darás cuenta que no lo necesitabas.</p>
        </div>
      `
    },
    {
      id: 'tips',
      titulo: 'Tips para ahorrar',
      icono: Award,
      color: 'bg-orange-500',
      contenido: `
        <h3 class="text-xl font-bold mb-4">💪 10 Tips para Ahorrar como un Pro</h3>
        
        <div class="space-y-3">
          <div class="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">1. Paga primero al ahorro</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Apenas recibas dinero, separa tu 20% para ahorrar. ¡Lo demás es para gastar!</p>
          </div>

          <div class="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">2. Lleva lunch al colegio</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Si gastas $5 diarios en el bar, en un mes son $100. ¡Llévatelo de casa y ahorra!</p>
          </div>

          <div class="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">3. Vende lo que no uses</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Ropa, juguetes, libros viejos. Todo se vende. Úsalo para tu meta.</p>
          </div>

          <div class="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">4. Compara precios</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Antes de comprar, busca en 3 lugares diferentes. A veces hay grandes diferencias.</p>
          </div>

          <div class="bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">5. Evita las compras impulsivas</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Si ves algo que quieres, espera 1 semana. Si todavía lo quieres, cómpralo.</p>
          </div>

          <div class="bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">6. Haz trabajitos extra</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Lavar el auto, ayudar a vecinos, vender cosas. Aumenta tus ingresos.</p>
          </div>

          <div class="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">7. Registra TODO</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Usa SmartSave para anotar cada gasto. Te sorprenderás de dónde se va tu dinero.</p>
          </div>

          <div class="bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">8. Aprovecha ofertas</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Black Friday, Cyber Monday, rebajas. Compra cuando hay descuentos.</p>
          </div>

          <div class="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">9. Busca alternativas gratis</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">En vez del cine ($10), ve películas en casa. Hay muchas opciones gratis.</p>
          </div>

          <div class="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 p-4 rounded-xl">
            <h4 class="font-bold mb-1">10. Celebra tus logros</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Cuando alcances una meta, date un pequeño premio. ¡Te lo mereces!</p>
          </div>
        </div>
      `
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          📚 Educación Financiera
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Aprende a manejar tu dinero como un experto
        </p>
      </div>

      {!leccionActual ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lecciones.map((leccion) => {
            const Icon = leccion.icono
            return (
              <button
                key={leccion.id}
                onClick={() => setLeccionActual(leccion.id)}
                className="card hover-lift cursor-pointer text-left group"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 ${leccion.color} rounded-xl group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                      {leccion.titulo}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Click para aprender
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="card">
          <button
            onClick={() => setLeccionActual(null)}
            className="mb-4 text-purple-600 hover:text-purple-700 font-semibold flex items-center gap-2"
          >
            ← Volver a lecciones
          </button>
          <div 
            className="prose dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ 
              __html: lecciones.find(l => l.id === leccionActual)?.contenido || '' 
            }}
          />
        </div>
      )}
    </div>
  )
}