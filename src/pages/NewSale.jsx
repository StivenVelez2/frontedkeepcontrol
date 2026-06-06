import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import {
  ArrowLeft,
  ShoppingCart,
  Plus,
  Trash2,
  AlertTriangle,
  Save,
  Search,
} from "lucide-react"
import api from "../api/client"
import { formatCurrency } from "../lib/utils"

export default function NewSale() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [productSearch, setProductSearch] = useState("")
  const [showProducts, setShowProducts] = useState(false)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    try {
      const data = await api.get("/productos")
      setProducts(data)
    } catch (err) {
      setError("Error al cargar productos")
    } finally {
      setFetching(false)
    }
  }

  function addItem(product) {
    setItems((prev) => {
      const existing = prev.find((i) => i.producto_id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.producto_id === product.id
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        )
      }
      return [
        ...prev,
        {
          producto_id: product.id,
          nombre: product.nombre,
          precio_unitario: product.precio,
          cantidad: 1,
          max_stock: product.stock,
        },
      ]
    })
    setShowProducts(false)
    setProductSearch("")
  }

  function updateQuantity(productoId, qty) {
    const q = Math.max(1, parseInt(qty) || 1)
    setItems((prev) =>
      prev.map((i) =>
        i.producto_id === productoId ? { ...i, cantidad: q } : i
      )
    )
  }

  function removeItem(productoId) {
    setItems((prev) => prev.filter((i) => i.producto_id !== productoId))
  }

  const total = items.reduce(
    (sum, i) => sum + i.precio_unitario * i.cantidad,
    0
  )

  const filteredProducts = products.filter(
    (p) =>
      p.nombre?.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.categoria?.toLowerCase().includes(productSearch.toLowerCase())
  )

  async function handleSubmit(e) {
    e.preventDefault()
    if (items.length === 0) {
      setError("Agrega al menos un producto")
      return
    }
    try {
      setLoading(true)
      setError(null)
      await api.post("/ventas", {
        total,
        detalles: items.map((i) => ({
          producto_id: i.producto_id,
          cantidad: i.cantidad,
          precio_unitario: i.precio_unitario,
          subtotal: i.precio_unitario * i.cantidad,
        })),
      })
      navigate("/ventas")
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/ventas"
          className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-xl font-semibold">Nueva Venta</h2>
          <p className="text-sm text-gray-500">
            Registra una venta en el sistema
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-gray-800/60 bg-[#0d0d15] p-6 space-y-5"
      >
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-600/10 border border-rose-600/20 text-rose-400 text-sm">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium">Productos</label>
            <button
              type="button"
              onClick={() => setShowProducts(!showProducts)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600/10 hover:bg-violet-600/20 text-violet-400 text-xs font-medium border border-violet-600/20 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Agregar
            </button>
          </div>

          {showProducts && (
            <div className="mb-4 rounded-lg border border-gray-800/60 bg-[#0a0a0f] overflow-hidden">
              <div className="p-2 border-b border-gray-800/60">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Buscar producto..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    autoFocus
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0d0d15] border border-gray-800/40 text-xs placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50"
                  />
                </div>
              </div>
              <div className="max-h-48 overflow-y-auto">
                {filteredProducts.length === 0 ? (
                  <p className="text-center py-6 text-xs text-gray-500">
                    Sin productos disponibles
                  </p>
                ) : (
                  filteredProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => addItem(p)}
                      disabled={p.stock <= 0}
                      className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-white/[0.03] text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed border-b border-gray-800/30 last:border-0"
                    >
                      <span className="font-medium">{p.nombre}</span>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-gray-400">
                          {formatCurrency(p.precio)}
                        </span>
                        <span className="text-gray-500">Stock: {p.stock}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          {items.length === 0 ? (
            <div className="text-center py-8 text-gray-500 rounded-lg border border-dashed border-gray-800/40">
              <ShoppingCart className="w-6 h-6 mx-auto mb-2 opacity-40" />
              <p className="text-xs">Agrega productos a la venta</p>
            </div>
          ) : (
            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.producto_id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] border border-gray-800/40"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {item.nombre}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatCurrency(item.precio_unitario)} c/u
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={item.cantidad}
                      onChange={(e) =>
                        updateQuantity(item.producto_id, e.target.value)
                      }
                      min="1"
                      max={item.max_stock}
                      className="w-16 px-2 py-1.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-xs text-center focus:outline-none focus:border-violet-500/50"
                    />
                    <span className="text-sm font-medium w-20 text-right">
                      {formatCurrency(
                        item.precio_unitario * item.cantidad
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.producto_id)}
                      className="p-1.5 rounded-lg hover:bg-rose-600/10 text-gray-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-800/60">
          <span className="text-sm text-gray-400">Total de la venta</span>
          <span className="text-2xl font-bold text-emerald-400">
            {formatCurrency(total)}
          </span>
        </div>

        <div className="flex justify-end gap-3">
          <Link
            to="/ventas"
            className="px-4 py-2.5 rounded-lg text-sm font-medium border border-gray-800/60 hover:bg-white/5 transition-colors"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={loading || items.length === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {loading ? "Registrando..." : "Registrar Venta"}
          </button>
        </div>
      </form>
    </div>
  )
}
