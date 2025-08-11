import { useEffect, useState } from 'react'
import { fetchProductos, eliminarProducto } from '../api/productosApi'

export default function ProductoList({ onEditar }) {
  const [productos, setProductos] = useState([])

  useEffect(() => {
    cargarProductos()
  }, [])

  async function cargarProductos() {
    const datos = await fetchProductos()
    setProductos(datos)
  }

  async function handleEliminar(id) {
    if (window.confirm('¿Eliminar este producto?')) {
      await eliminarProducto(id)
      cargarProductos()
    }
  }

  return (
    <div>
      <h2>Productos</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Cantidad</th>
            <th>Precio</th>
            <th>Stock Mínimo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p._id} style={{ backgroundColor: p.cantidad <= p.stockMinimo ? '#ffcdd2' : 'transparent' }}>
              <td>{p.nombre}</td>
              <td>{p.categoria}</td>
              <td>{p.cantidad}</td>
              <td>${p.precio.toFixed(2)}</td>
              <td>{p.stockMinimo}</td>
              <td>
                <button onClick={() => onEditar(p)}>Editar</button>
                <button onClick={() => handleEliminar(p._id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
