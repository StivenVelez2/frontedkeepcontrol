import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { ArrowLeft, Save, AlertTriangle } from "lucide-react"
import api from "../api/client"

export default function ProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    talla: "",
    color: "",
    categoria: "",
  })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(isEditing)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (isEditing) fetchProduct()
  }, [id])

  async function fetchProduct() {
    try {
      const data = await api.get(`/productos/${id}`)
      setForm({
        nombre: data.nombre || "",
        descripcion: data.descripcion || "",
        precio: data.precio?.toString() || "",
        stock: data.stock?.toString() || "",
        talla: data.talla || "",
        color: data.color || "",
        categoria: data.categoria || "",
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setFetching(false)
    }
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      setLoading(true)
      setError(null)
      const payload = {
        ...form,
        precio: parseFloat(form.precio),
        stock: parseInt(form.stock) || 0,
      }

      if (isEditing) {
        await api.put(`/productos/${id}`, payload)
      } else {
        await api.post("/productos", payload)
      }
      navigate("/productos")
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="space-y-3 animate-pulse w-full max-w-xl">
          <div className="h-8 w-48 bg-white/5 rounded" />
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-12 bg-white/5 rounded" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/productos"
          className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-xl font-semibold">
            {isEditing ? "Editar Producto" : "Nuevo Producto"}
          </h2>
          <p className="text-sm text-gray-500">
            {isEditing
              ? "Actualiza los datos del producto"
              : "Registra un nuevo producto en el catálogo"}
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
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium mb-1.5">
              Nombre del Producto *
            </label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              required
              placeholder="Ej: Camiseta básica negra"
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Precio *
            </label>
            <input
              type="number"
              name="precio"
              value={form.precio}
              onChange={handleChange}
              required
              step="0.01"
              min="0"
              placeholder="0.00"
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Stock *
            </label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Talla</label>
            <input
              type="text"
              name="talla"
              value={form.talla}
              onChange={handleChange}
              placeholder="Ej: M, L, XL"
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Color</label>
            <input
              type="text"
              name="color"
              value={form.color}
              onChange={handleChange}
              placeholder="Ej: Negro, Blanco"
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Categoría
            </label>
            <input
              type="text"
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              placeholder="Ej: Camisetas, Pantalones"
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium mb-1.5">
              Descripción
            </label>
            <textarea
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              rows={3}
              placeholder="Descripción del producto..."
              className="w-full px-3 py-2.5 rounded-lg bg-[#0a0a0f] border border-gray-800/60 text-sm placeholder:text-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Link
            to="/productos"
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
            {loading
              ? "Guardando..."
              : isEditing
              ? "Guardar Cambios"
              : "Crear Producto"}
          </button>
        </div>
      </form>
    </div>
  )
}
