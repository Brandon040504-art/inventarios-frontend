const API_URL = 'https://inventarios-backend-jv7x.onrender.com/api/productos'

export async function fetchProductos() {
  const res = await fetch(API_URL)
  return res.json()
}

export async function crearProducto(producto) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  })
  return res.json()
}

export async function actualizarProducto(id, producto) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  })
  return res.json()
}

export async function eliminarProducto(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
  return res.json()
}

export async function fetchProductosStockBajo() {
  const res = await fetch(`${API_URL}/alertas/stock-bajo`)
  return res.json()
}
