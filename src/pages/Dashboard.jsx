import { useState, useEffect } from "react"
import {
  TrendingUp,
  ShoppingCart,
  Shirt,
  RotateCcw,
  DollarSign,
  AlertTriangle,
} from "lucide-react"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"
import api from "../api/client"
import StatCard from "../components/StatCard"
import { formatCurrency } from "../lib/utils"

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMetrics()
  }, [])

  async function fetchMetrics() {
    try {
      setLoading(true)
      setError(null)
      const data = await api.get("/dashboard")
      setMetrics(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const chartData = (metrics?.ventas_por_dia || []).map((v) => ({
    dia: v.dia,
    total: v.total,
  }))

  const topProducts = metrics?.productos_mas_vendidos || []

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="p-4 rounded-full bg-rose-600/10 border border-rose-600/20">
          <AlertTriangle className="w-8 h-8 text-rose-400" />
        </div>
        <p className="text-rose-400 font-medium">{error}</p>
        <button
          onClick={fetchMetrics}
          className="px-4 py-2 text-sm rounded-lg bg-violet-600 hover:bg-violet-500 transition-colors"
        >
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Ingresos Totales"
          value={formatCurrency(metrics?.ingresos_totales ?? 0)}
          icon={TrendingUp}
          subtitle="ventas acumuladas"
          color="violet"
          loading={loading}
        />
        <StatCard
          title="Productos"
          value={metrics?.total_productos ?? 0}
          icon={Shirt}
          subtitle="en catálogo"
          color="emerald"
          loading={loading}
        />
        <StatCard
          title="Ventas"
          value={metrics?.total_ventas ?? 0}
          icon={ShoppingCart}
          subtitle="transacciones"
          color="amber"
          loading={loading}
        />
        <StatCard
          title="Devoluciones"
          value={metrics?.total_devoluciones ?? 0}
          icon={RotateCcw}
          subtitle="registradas"
          color="rose"
          loading={loading}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-gray-800/60 bg-[#0d0d15] p-5">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-violet-400" />
            Ventas por Día
          </h3>
          <div className="h-72">
            {chartData.length === 0 && !loading ? (
              <div className="flex items-center justify-center h-full text-sm text-gray-500">
                No hay datos de ventas
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#1f2937"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="dia"
                    stroke="#6b7280"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#6b7280"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a2e",
                      border: "1px solid #2d2d44",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                    labelStyle={{ color: "#e5e7eb" }}
                    formatter={(value) => [
                      formatCurrency(value),
                      "Total",
                    ]}
                  />
                  <Bar
                    dataKey="total"
                    fill="#8b5cf6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-gray-800/60 bg-[#0d0d15] p-5">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Productos Más Vendidos
          </h3>
          <div className="space-y-3">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-14 bg-white/5 rounded-lg animate-pulse"
                />
              ))
            ) : topProducts.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">
                Sin ventas registradas
              </p>
            ) : (
              topProducts.map((product, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-gray-800/40"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-bold text-gray-500 w-5">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">
                        {product.nombre}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-600/10 px-2 py-1 rounded">
                    {product.total_vendido} vendidos
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
