function Cart({ carrito, onEliminar }) {
  const total = carrito.reduce((acc, item) => acc + item.precio, 0);
  return (
    <div style={{ padding: '2rem' }}>
      <h2>🛒 Carrito de Compras</h2>
      {carrito.length === 0 ? (
        <p style={{ color: '#888' }}>Tu carrito está vacío.</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {carrito.map((item, index) => (
              <li key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', marginBottom: '0.5rem', background: '#fff8f0', border: '1px solid #ddd', borderRadius: '6px' }}>
                <span>{item.nombre}</span>
                <span style={{ fontWeight: 'bold', color: '#8B4513' }}>S/ {item.precio.toFixed(2)}</span>
                <button onClick={() => onEliminar(index)} style={{ background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', borderRadius: '4px', padding: '0.25rem 0.5rem', cursor: 'pointer' }}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
          <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Total: S/ {total.toFixed(2)}</p>
          <button onClick={() => alert('¡Pedido realizado con éxito!')} style={{ background: '#27ae60', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' }}>
            Realizar Pedido
          </button>
        </>
      )}
    </div>
  );
}
export default Cart;