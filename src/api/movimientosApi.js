const API_URL = 'https://inventarios-backend-jv7x.onrender.com/api/movimientos'

export async function fetchMovimientos() {
  const res = await fetch(API_URL)
  return res.json()
}

export async function crearMovimiento(movimiento) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(movimiento),
  })
  return res.json()
}
