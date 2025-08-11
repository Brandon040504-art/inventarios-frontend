import { useState } from 'react'
import Dashboard from './components/Dashboard'
import ProductoForm from './components/ProductoForm'
import ProductoList from './components/ProductoList'
import MovimientoForm from './components/MovimientoForm'
import MovimientoList from './components/MovimientoList'

import {
  crearProducto,
  actualizarProducto,
} from './api/productosApi'

import { crearMovimiento } from './api/movimientosApi'

export default function App() {
  const [productoEditado, setProductoEditado] = useState(null)

  async function handleGuardarProducto(producto) {
    if (producto._id) {
      await actualizarProducto(producto._id, producto)
    } else {
      await crearProducto(producto)
    }
    setProductoEditado(null)
  }

  function handleEditarProducto(producto) {
    setProductoEditado(producto)
  }

  async function handleRegistrarMovimiento(movimiento) {
    await crearMovimiento(movimiento)
  }

  return (
    <div>
      <Dashboard />
      <hr />
      <h2>{productoEditado ? 'Editar Producto' : 'Crear Producto'}</h2>
      <ProductoForm
        productoEditado={productoEditado}
        onSubmit={handleGuardarProducto}
        onCancel={() => setProductoEditado(null)}
      />
      <ProductoList onEditar={handleEditarProducto} />
      <hr />
      <h2>Registrar Movimiento</h2>
      <MovimientoForm onSubmit={handleRegistrarMovimiento} />
      <MovimientoList />
    </div>
  )
}

