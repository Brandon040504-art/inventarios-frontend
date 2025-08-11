import { useState, useEffect } from 'react'
import { fetchProductos } from '../api/productosApi'

export default function MovimientoForm({ onSubmit }) {
  const [productos, setProductos] = useState([])
  const [movimiento, setMovimiento] = useState({
    producto: '',
    tipo: 'entrada',
    cantidad: 1,
  })

  useEffect(() => {
    fetchProductos().then(setProductos)
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setMovimiento(prev => ({
      ...prev,
      [name]: name === 'cantidad' ? Number(value) : value
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(movimiento)
    setMovimiento({
      producto: '',
      tipo: 'entrada',
      cantidad: 1,
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <select name="producto" value={movimiento.producto} onChange={handleChange} required>
        <option value="">Selecciona un producto</option>
        {productos.map(p => (
          <option key={p._id} value={p._id}>{p.nombre}</option>
        ))}
      </select>

      <select name="tipo" value={movimiento.tipo} onChange={handleChange}>
        <option value="entrada">Entrada</option>
        <option value="salida">Salida</option>
      </select>

      <input
        type="number"
        name="cantidad"
        min="1"
        value={movimiento.cantidad}
        onChange={handleChange}
        required
      />

      <button type="submit">Registrar movimiento</button>
    </form>
  )
}
