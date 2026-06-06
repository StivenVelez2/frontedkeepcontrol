import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  Shirt,
  Edit3,
  Trash2,
  Package,
  DollarSign,
  AlertTriangle,
} from "lucide-react"
import api from "../api/client"
import { formatCurrency } from "../lib/utils"

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProduct()
  }, [id])

  async function fetchProduct() {
    try {
      setLoading(true)
      setError(null)
      const data = await api.get(`/productos/${id}`)
      setProduct(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm("¿Eliminar este producto?")) return
    try {
      await api.delete(`/productos/${id}`)
      navigate("/productos")
    } catch (err) {
      alert("Error al eliminar: " + err.message)
    }
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="p-4 rounded-full bg-rose-600/10 border border-rose-600/20">
          <AlertTriangle className="w-8 h-8 text-rose-400" />
        </div>
        <p className="text-rose-400 font-medium">{error}</p>
        <button
          onClick={fetchProduct}
          className="px-4 py-2 text-sm rounded-lg bg-violet-600 hover:bg-violet-500 transition-colors"
        >
          Reintentar
        </button>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-white/5 rounded" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 h-64 bg-white/5 rounded-xl" />
          <div className="h-64 bg-white/5 rounded-xl" />
        </div>
      </div>
    )
  }

  if (!product) return null

  const stockColor =
    product.stock <= 5
      ? "text-rose-400 bg-rose-600/10 border-rose-600/20"
      : product.stock <= 15
      ? "text-amber-400 bg-amber-600/10 border-amber-600/20"
      : "text-emerald-400 bg-emerald-600/10 border-emerald-600/20"

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/productos"
          className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-xl font-semibold">{product.nombre}</h2>
          <p className="text-sm text-gray-500">Detalle del producto</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-gray-800/60 bg-[#0d0d15] p-6">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Shirt className="w-4 h-4 text-violet-400" />
              Información General
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-gray-500 mb-1">Nombre</p>
                <p className="text-sm font-medium">{product.nombre}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Categoría</p>
                <p className="text-sm">{product.categoria || "General"}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Talla</p>
                <p className="text-sm">{product.talla || "—"}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Color</p>
                <p className="text-sm">{product.color || "—"}</p>
              </div>
              {product.descripcion && (
                <div className="sm:col-span-2">
                  <p className="text-xs text-gray-500 mb-1">Descripción</p>
                  <p className="text-sm text-gray-300">
                    {product.descripcion}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-gray-800/60 bg-[#0d0d15] p-6">
            <h3 className="text-sm font-semibold mb-4">Precio y Stock</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-gray-800/40">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm text-gray-400">Precio</span>
                </div>
                <span className="text-lg font-bold text-emerald-400">
                  {formatCurrency(product.precio)}
                </span>
              </div>
              <div
                className={`flex items-center justify-between p-3 rounded-lg border ${stockColor}`}
              >
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  <span className="text-sm">Stock</span>
                </div>
                <span className="text-lg font-bold">{product.stock} uds</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Link
              to={`/productos/${product.id}/editar`}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              Editar
            </Link>
            <button
              onClick={handleDelete}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 text-sm font-medium border border-rose-600/20 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
