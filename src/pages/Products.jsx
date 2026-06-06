import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import {
  Plus,
  Search,
  Shirt,
  MoreHorizontal,
  Edit3,
  Trash2,
  Eye,
  AlertTriangle,
} from "lucide-react"
import api from "../api/client"
import { formatCurrency } from "../lib/utils"

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState("")
  const [showMenu, setShowMenu] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    try {
      setLoading(true)
      setError(null)
      const data = await api.get("/productos")
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm("¿Eliminar este producto?")) return
    try {
      await api.delete(`/productos/${id}`)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      alert("Error al eliminar: " + err.message)
    }
  }

  const filtered = products.filter(
    (p) =>
      p.nombre?.toLowerCase().includes(search.toLowerCase()) ||
      p.categoria?.toLowerCase().includes(search.toLowerCase())
  )

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="p-4 rounded-full bg-rose-600/10 border border-rose-600/20">
          <AlertTriangle className="w-8 h-8 text-rose-400" />
        </div>
        <p className="text-rose-400 font-medium">{error}</p>
        <button
          onClick={fetchProducts}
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
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0d0d15] border border-gray-800/60 text-sm placeholder:text-gray-500 focus:outline-none focus:border-violet-500/50 transition-colors"
          />
        </div>
        <Link
          to="/productos/nuevo"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nuevo Producto
        </Link>
      </div>

      <div className="rounded-xl border border-gray-800/60 bg-[#0d0d15] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800/60 bg-white/[0.02]">
                <th className="text-left py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Producto
                </th>
                <th className="text-left py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Categoría
                </th>
                <th className="text-left py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Talla
                </th>
                <th className="text-left py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Color
                </th>
                <th className="text-right py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Precio
                </th>
                <th className="text-right py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Stock
                </th>
                <th className="text-right py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 7 }).map((_, j) => (
                      <td key={j} className="py-4 px-4">
                        <div className="h-4 bg-white/5 rounded animate-pulse" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-500">
                    <Shirt className="w-8 h-8 mx-auto mb-3 opacity-30" />
                    <p>
                      {search
                        ? "Sin resultados para tu búsqueda"
                        : "No hay productos registrados"}
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-gray-800/30 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600/20 to-indigo-600/10 flex items-center justify-center flex-shrink-0 border border-violet-600/10">
                          <Shirt className="w-4 h-4 text-violet-400" />
                        </div>
                        <div>
                          <Link
                            to={`/productos/${product.id}`}
                            className="font-medium hover:text-violet-400 transition-colors"
                          >
                            {product.nombre}
                          </Link>
                          {product.descripcion && (
                            <p className="text-xs text-gray-500 truncate max-w-[200px]">
                              {product.descripcion}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs bg-white/[0.04] px-2 py-1 rounded-full border border-gray-800/40">
                        {product.categoria || "General"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-400 text-xs">
                      {product.talla || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-gray-400 text-xs">
                      {product.color || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right font-medium">
                      {formatCurrency(product.precio)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                          product.stock <= 5
                            ? "bg-rose-600/10 text-rose-400"
                            : product.stock <= 15
                            ? "bg-amber-600/10 text-amber-400"
                            : "bg-emerald-600/10 text-emerald-400"
                        }`}
                      >
                        {product.stock} uds
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right relative">
                      <button
                        onClick={() =>
                          setShowMenu(
                            showMenu === product.id ? null : product.id
                          )
                        }
                        className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                      {showMenu === product.id && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setShowMenu(null)}
                          />
                          <div className="absolute right-4 top-10 z-20 w-36 rounded-lg border border-gray-800/60 bg-[#14141f] shadow-xl py-1">
                            <Link
                              to={`/productos/${product.id}`}
                              onClick={() => setShowMenu(null)}
                              className="flex items-center gap-2 px-3 py-2 text-xs hover:bg-white/5 transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Ver detalle
                            </Link>
                            <Link
                              to={`/productos/${product.id}/editar`}
                              onClick={() => setShowMenu(null)}
                              className="flex items-center gap-2 px-3 py-2 text-xs hover:bg-white/5 transition-colors"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Editar
                            </Link>
                            <button
                              onClick={() => {
                                setShowMenu(null)
                                handleDelete(product.id)
                              }}
                              className="flex items-center gap-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-600/10 w-full text-left transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Eliminar
                            </button>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
