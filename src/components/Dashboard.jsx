import { useEffect, useState } from 'react'
import { fetchProductos, fetchProductosStockBajo } from '../api/productosApi'
import { fetchMovimientos } from '../api/movimientosApi'

export default function Dashboard() {
  const [totalProductos, setTotalProductos] = useState(0)
  const [productosBajoStock, setProductosBajoStock] = useState([])
  const [movimientos, setMovimientos] = useState([])

  useEffect(() => {
    cargarDatos()
  }, [])

  async function cargarDatos() {
    const productos = await fetchProductos()
    const bajoStock = await fetchProductosStockBajo()
    const movs = await fetchMovimientos()

    setTotalProductos(productos.length)
    setProductosBajoStock(bajoStock)
    setMovimientos(movs)
  }

  return (
    <div>
      <h1>Tiendita</h1>
      <p>Total de productos: {totalProductos}</p>
      <p>Productos con stock bajo: {productosBajoStock.length}</p>
      <h3>Últimos movimientos</h3>
      <ul>
        {movimientos.slice(-5).map(mov => (
          <li key={mov._id}>
            {mov.tipo} - {mov.producto?.nombre || 'Producto eliminado'} - Cantidad: {mov.cantidad} - Fecha: {new Date(mov.fecha).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  )
}
