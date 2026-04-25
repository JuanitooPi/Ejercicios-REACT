import { useState } from 'react';

const productosIniciales = [
  { id: 1, nombre: 'Canasta de Mimbre', precio: 25.00, descripcion: 'Tejida a mano con fibras naturales.', imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },
  { id: 2, nombre: 'Cerámica Pintada', precio: 40.00, descripcion: 'Decorada con diseños andinos.', imagen: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=300' },
  { id: 3, nombre: 'Tapiz de Lana', precio: 60.00, descripcion: 'Elaborado en telar tradicional.', imagen: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300' },
  { id: 4, nombre: 'Joyería de Plata', precio: 35.00, descripcion: 'Piezas únicas artesanales.', imagen: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300' },
];

const formInicial = { nombre: '', precio: '', descripcion: '', imagen: '' };
const erroresIniciales = { nombre: '', precio: '', descripcion: '' };

function ProductList({ onAgregar }) {
  const [productos, setProductos] = useState(productosIniciales);
  const [form, setForm] = useState(formInicial);
  const [errores, setErrores] = useState(erroresIniciales);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [imagenError, setImagenError] = useState({});

  const validar = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio.';
    if (!form.precio || isNaN(form.precio) || Number(form.precio) <= 0)
      e.precio = 'Ingresa un precio válido mayor a 0.';
    if (!form.descripcion.trim()) e.descripcion = 'La descripción es obligatoria.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrores({ ...errores, [name]: '' });
  };

  const handleCrear = (e) => {
    e.preventDefault();
    const nuevosErrores = validar();
    if (Object.keys(nuevosErrores).length > 0) { setErrores(nuevosErrores); return; }
    const nuevo = {
      id: Date.now(),
      nombre: form.nombre.trim(),
      precio: parseFloat(form.precio),
      descripcion: form.descripcion.trim(),
      imagen: form.imagen.trim(),
    };
    setProductos([...productos, nuevo]);
    setForm(formInicial);
    setErrores(erroresIniciales);
    setMostrarForm(false);
  };

  const handleEliminarProducto = (id) => {
    setProductos(productos.filter(p => p.id !== id));
  };

  const inputStyle = {
    width: '100%', padding: '0.6rem', marginBottom: '0.25rem',
    border: '1px solid #ccc', borderRadius: '6px',
    fontSize: '0.95rem', boxSizing: 'border-box',
  };
  const errorStyle = { color: '#c0392b', fontSize: '0.8rem', marginBottom: '0.5rem' };

  return (
    <div style={{ padding: '2rem' }}>

      {/* Encabezado */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0 }}>Lista de Productos ({productos.length})</h2>
        <button
          onClick={() => setMostrarForm(!mostrarForm)}
          style={{ background: mostrarForm ? '#888' : '#8B4513', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.95rem' }}
        >
          {mostrarForm ? '✕ Cancelar' : '+ Nuevo Producto'}
        </button>
      </div>

      {/* Formulario crear producto */}
      {mostrarForm && (
        <div style={{ background: '#fff8f0', border: '1px solid #e0c4a0', borderRadius: '10px', padding: '1.5rem', marginBottom: '2rem' }}>
          <h3 style={{ margin: '0 0 1rem', color: '#8B4513' }}>Crear nuevo producto</h3>
          <form onSubmit={handleCrear}>
            <label style={{ fontSize: '0.9rem' }}>Nombre *</label>
            <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Ej: Bolso Tejido" style={inputStyle} />
            {errores.nombre && <p style={errorStyle}>{errores.nombre}</p>}

            <label style={{ fontSize: '0.9rem' }}>Precio (S/) *</label>
            <input name="precio" value={form.precio} onChange={handleChange} placeholder="Ej: 45.00" type="number" min="0" step="0.01" style={inputStyle} />
            {errores.precio && <p style={errorStyle}>{errores.precio}</p>}

            <label style={{ fontSize: '0.9rem' }}>Descripción *</label>
            <textarea name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Describe el producto..." rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
            {errores.descripcion && <p style={errorStyle}>{errores.descripcion}</p>}

            <label style={{ fontSize: '0.9rem' }}>URL de imagen <span style={{ color: '#888' }}>(opcional)</span></label>
            <input name="imagen" value={form.imagen} onChange={handleChange} placeholder="https://..." style={inputStyle} />

            {/* Preview imagen */}
            {form.imagen.trim() && (
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.85rem', color: '#888', margin: '0 0 4px' }}>Vista previa:</p>
                <img
                  src={form.imagen}
                  alt="preview"
                  onError={(e) => e.target.style.display = 'none'}
                  style={{ width: '120px', height: '100px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #ccc' }}
                />
              </div>
            )}

            <button type="submit" style={{ background: '#27ae60', color: 'white', border: 'none', padding: '0.7rem 2rem', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem', width: '100%' }}>
              Guardar Producto
            </button>
          </form>
        </div>
      )}

      {/* Grid de productos */}
      {productos.length === 0 ? (
        <p style={{ color: '#888' }}>No hay productos. ¡Crea el primero!</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {productos.map((producto) => (
            <div key={producto.id} style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', background: '#fff8f0', display: 'flex', flexDirection: 'column' }}>

              {/* Imagen */}
              {producto.imagen && !imagenError[producto.id] ? (
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  onError={() => setImagenError(prev => ({ ...prev, [producto.id]: true }))}
                  style={{ width: '100%', height: '160px', objectFit: 'cover' }}
                />
              ) : (
                <div style={{ width: '100%', height: '160px', background: '#e8d5b7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                  🧶
                </div>
              )}

              {/* Info */}
              <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ margin: '0 0 0.4rem' }}>{producto.nombre}</h3>
                <p style={{ fontSize: '0.88rem', color: '#555', flex: 1 }}>{producto.descripcion}</p>
                <p style={{ fontWeight: 'bold', color: '#8B4513', margin: '0.5rem 0' }}>S/ {producto.precio.toFixed(2)}</p>

                <button onClick={() => onAgregar(producto)} style={{ background: '#8B4513', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer', marginBottom: '0.4rem' }}>
                  Agregar al carrito
                </button>
                <button onClick={() => handleEliminarProducto(producto.id)} style={{ background: 'transparent', color: '#c0392b', border: '1px solid #c0392b', padding: '0.4rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' }}>
                  Eliminar producto
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;