import { useState, useEffect } from 'react'

export default function ProductoForm({ productoEditado, onSubmit, onCancel }) {
  const [producto, setProducto] = useState({
    nombre: '',
    categoria: '',
    cantidad: 0,
    descripcion: '',
    precio: 0,
    stockMinimo: 5,
  })

  useEffect(() => {
    if (productoEditado) setProducto(productoEditado)
  }, [productoEditado])

  function handleChange(e) {
    const { name, value } = e.target
    setProducto(prev => ({ ...prev, [name]: name === 'nombre' || name === 'categoria' || name === 'descripcion' ? value : Number(value) }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(producto)
    setProducto({
      nombre: '',
      categoria: '',
      cantidad: 0,
      descripcion: '',
      precio: 0,
      stockMinimo: 5,
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="nombre" placeholder="Nombre" value={producto.nombre} onChange={handleChange} required />
      <input name="categoria" placeholder="Categoría" value={producto.categoria} onChange={handleChange} required />
      <input type="number" name="cantidad" placeholder="Cantidad" value={producto.cantidad} onChange={handleChange} required min="0" />
      <input name="descripcion" placeholder="Descripción" value={producto.descripcion} onChange={handleChange} />
      <input type="number" name="precio" placeholder="Precio" value={producto.precio} onChange={handleChange} required min="0" step="0.01" />
      <input type="number" name="stockMinimo" placeholder="Stock mínimo" value={producto.stockMinimo} onChange={handleChange} required min="0" />
      <button type="submit">Guardar</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancelar</button>}
    </form>
  )
}
