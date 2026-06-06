import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Layout from "./components/Layout"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"
import ProductDetail from "./pages/ProductDetail"
import ProductForm from "./pages/ProductForm"
import Sales from "./pages/Sales"
import NewSale from "./pages/NewSale"
import Returns from "./pages/Returns"
import NewReturn from "./pages/NewReturn"
import AIAssistant from "./pages/AIAssistant"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="productos" element={<Products />} />
          <Route path="productos/nuevo" element={<ProductForm />} />
          <Route path="productos/:id" element={<ProductDetail />} />
          <Route path="productos/:id/editar" element={<ProductForm />} />
          <Route path="ventas" element={<Sales />} />
          <Route path="ventas/nueva" element={<NewSale />} />
          <Route path="devoluciones" element={<Returns />} />
          <Route path="devoluciones/nueva" element={<NewReturn />} />
          <Route path="asistente" element={<AIAssistant />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
