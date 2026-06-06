import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import {
  Plus,
  Search,
  RotateCcw,
  Eye,
  AlertTriangle,
} from "lucide-react"
import api from "../api/client"
import { formatCurrency, formatDate } from "../lib/utils"

export default function Returns() {
  const [returns, setReturns] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    Promise.all([fetchReturns(), fetchProducts()])
  }, [])

  async function fetchReturns() {
    try {
      setLoading(true)
      setError(null)
      const data = await api.get("/devoluciones")
      setReturns(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function fetchProducts() {
    try {
      const data = await api.get("/productos")
      setProducts(data)
    } catch (_) {}
  }

  function getProductName(productoId) {
    const p = products.find((pr) => pr.id === productoId)
    return p?.nombre || `ID: ${productoId}`
  }

  const filtered = returns.filter(
    (r) =>
      r.id?.toString().includes(search) ||
      r.motivo?.toLowerCase().includes(search.toLowerCase())
  )

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="p-4 rounded-full bg-rose-600/10 border border-rose-600/20">
          <AlertTriangle className="w-8 h-8 text-rose-400" />
        </div>
        <p className="text-rose-400 font-medium">{error}</p>
        <button
          onClick={fetchReturns}
          className="px-4 py-2 text-sm rounded-lg bg-violet-600 hover:bg-violet-500 transition-colors"
        >
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Buscar devolución..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0d0d15] border border-gray-800/60 text-sm placeholder:text-gray-500 focus:outline-none focus:border-violet-500/50 transition-colors"
          />
        </div>
        <Link
          to="/devoluciones/nueva"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nueva Devolución
        </Link>
      </div>

      <div className="rounded-xl border border-gray-800/60 bg-[#0d0d15] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800/60 bg-white/[0.02]">
                <th className="text-left py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  ID
                </th>
                <th className="text-left py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Producto
                </th>
                <th className="text-left py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Motivo
                </th>
                <th className="text-right py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Cantidad
                </th>
                <th className="text-right py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Fecha
                </th>
                <th className="text-right py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="py-4 px-4">
                        <div className="h-4 bg-white/5 rounded animate-pulse" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                    <RotateCcw className="w-8 h-8 mx-auto mb-3 opacity-30" />
                    <p>
                      {search
                        ? "Sin resultados"
                        : "No hay devoluciones registradas"}
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((ret) => (
                  <tr
                    key={ret.id}
                    className="border-b border-gray-800/30 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono text-xs text-gray-400">
                      #{ret.id}
                    </td>
                    <td className="py-3.5 px-4 font-medium">
                      {getProductName(ret.producto_id)}
                    </td>
                    <td className="py-3.5 px-4 text-gray-400 max-w-[200px] truncate">
                      {ret.motivo || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right">{ret.cantidad}</td>
                    <td className="py-3.5 px-4 text-right text-gray-400 text-xs">
                      {formatDate(ret.created_at || ret.fecha)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() =>
                          setSelected(
                            selected === ret.id ? null : ret.id
                          )
                        }
                        className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (() => {
        const ret = returns.find((r) => r.id === selected)
        if (!ret) return null
        return (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/60"
              onClick={() => setSelected(null)}
            />
            <div className="fixed inset-x-4 top-[15%] bottom-[15%] z-50 mx-auto max-w-lg rounded-xl border border-gray-800/60 bg-[#0d0d15] overflow-y-auto">
              <div className="sticky top-0 bg-[#0d0d15] border-b border-gray-800/60 px-5 py-4 flex items-center justify-between">
                <h3 className="font-semibold">Devolución #{ret.id}</h3>
                <button
                  onClick={() => setSelected(null)}
                  className="text-gray-400 hover:text-gray-200"
                >
                  ✕
                </button>
              </div>
              <div className="p-5 space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Producto</p>
                    <p className="font-medium">
                      {getProductName(ret.producto_id)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Fecha</p>
                    <p className="font-medium">
                      {formatDate(ret.created_at || ret.fecha)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Venta</p>
                    <p className="font-medium">#{ret.venta_id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Cantidad</p>
                    <p className="font-medium">{ret.cantidad}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Motivo</p>
                  <p className="p-3 rounded-lg bg-white/[0.03] border border-gray-800/40">
                    {ret.motivo || "Sin especificar"}
                  </p>
                </div>
              </div>
            </div>
          </>
        )
      })()}
    </div>
  )
}
