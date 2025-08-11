import { useEffect, useState } from 'react'
import { fetchMovimientos } from '../api/movimientosApi'

export default function MovimientoList() {
  const [movimientos, setMovimientos] = useState([])

  useEffect(() => {
    fetchMovimientos().then(setMovimientos)
  }, [])

  return (
    <div>
      <h2>Movimientos</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {movimientos.map(mov => (
            <tr key={mov._id}>
              <td>{mov.tipo}</td>
              <td>{mov.producto?.nombre || 'Producto eliminado'}</td>
              <td>{mov.cantidad}</td>
              <td>{new Date(mov.fecha).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
