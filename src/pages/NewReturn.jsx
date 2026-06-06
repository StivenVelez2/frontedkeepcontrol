import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import {
  ArrowLeft,
  AlertTriangle,
  Save,
  Search,
} from "lucide-react"
import api from "../api/client"
import { formatCurrency } from "../lib/utils"

export default function NewReturn() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [productSearch, setProductSearch] = useState("")
  const [showProducts, setShowProducts] = useState(false)
  const [form, setForm] = useState({
    venta_id: "",
    producto_id: "",
    cantidad: 1,
    motivo: "",
  })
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

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function selectProduct(product) {
    setForm((prev) => ({ ...prev, producto_id: product.id }))
    setShowProducts(false)
    setProductSearch("")
  }

  const filteredProducts = products.filter(
    (p) =>
      p.nombre?.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.categoria?.toLowerCase().includes(productSearch.toLowerCase())
  )

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.venta_id || !form.producto_id || !form.motivo) {
      setError("Completa todos los campos requeridos")
      return
    }
    try {
      setLoading(true)
      setError(null)
      await api.post("/devoluciones", {
        venta_id: parseInt(form.venta_id),
        producto_id: parseInt(form.producto_id),
        cantidad: parseInt(form.cantidad) || 1,
        motivo: form.motivo,
      })
      navigate("/devoluciones")
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/devoluciones"
          className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-xl font-semibold">Nueva Devolución</h2>
          <p className="text-sm text-gray-500">
            Registra una devolución en el sistema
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              ID de Venta *
            </label>
            <input
              type="number"
              name="venta_id"
              value={form.venta_id}
              onChange={handleChange}
              required
              min="1"
              placeholder="Ej: 1"
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Cantidad *
            </label>
            <input
              type="number"
              name="cantidad"
              value={form.cantidad}
              onChange={handleChange}
              required
              min="1"
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>

          <div className="sm:col-span-2">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium">Producto *</label>
              <button
                type="button"
                onClick={() => setShowProducts(!showProducts)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600/10 hover:bg-violet-600/20 text-violet-400 text-xs font-medium border border-violet-600/20 transition-colors"
              >
                Buscar producto
              </button>
            </div>
            {form.producto_id && (
              <div className="p-3 rounded-lg bg-violet-600/5 border border-violet-600/20 text-sm mb-2">
                {products.find((p) => p.id === parseInt(form.producto_id))
                  ?.nombre || `Producto ID: ${form.producto_id}`}
              </div>
            )}
            {showProducts && (
              <div className="rounded-lg border border-gray-800/60 bg-[#0a0a0f] overflow-hidden mb-2">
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
                <div className="max-h-40 overflow-y-auto">
                  {filteredProducts.length === 0 ? (
                    <p className="text-center py-6 text-xs text-gray-500">
                      Sin resultados
                    </p>
                  ) : (
                    filteredProducts.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => selectProduct(p)}
                        className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-white/[0.03] text-sm transition-colors border-b border-gray-800/30 last:border-0"
                      >
                        <span className="font-medium">{p.nombre}</span>
                        <span className="text-xs text-gray-400">
                          Stock: {p.stock}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium mb-1.5">
              Motivo de la Devolución *
            </label>
            <select
              name="motivo"
              value={form.motivo}
              onChange={handleChange}
              required
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm focus:outline-none focus:border-violet-500/50 transition-colors"
            >
              <option value="">Selecciona un motivo</option>
              <option value="Talla incorrecta">Talla incorrecta</option>
              <option value="Producto defectuoso">Producto defectuoso</option>
              <option value="Color incorrecto">Color incorrecto</option>
              <option value="Cliente insatisfecho">Cliente insatisfecho</option>
              <option value="Producto equivocado">Producto equivocado</option>
              <option value="Cambio de opinión">Cambio de opinión</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Link
            to="/devoluciones"
            className="px-4 py-2.5 rounded-lg text-sm font-medium border border-gray-800/60 hover:bg-white/5 transition-colors"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {loading ? "Registrando..." : "Registrar Devolución"}
          </button>
        </div>
      </form>
    </div>
  )
}
