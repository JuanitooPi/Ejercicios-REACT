import { Link, useLocation } from 'react-router-dom';

function Header({ cantidadCarrito }) {
  const location = useLocation();

  const linkStyle = (path) => ({
    color: 'white',
    textDecoration: 'none',
    fontWeight: location.pathname === path ? '500' : '400',
    borderBottom: location.pathname === path ? '2px solid white' : '2px solid transparent',
    paddingBottom: '2px',
  });

  return (
    <>
      <header style={{ background: '#8B4513', color: 'white', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.4rem' }}>🧶 Tienda de Artesanías</h1>
          <nav style={{ marginTop: '0.5rem', display: 'flex', gap: '1.5rem' }}>
            <Link to="/" style={linkStyle('/')}>Productos</Link>
            <Link to="/contacto" style={linkStyle('/contacto')}>Contacto</Link>
          </nav>
        </div>
      </header>

      {/* Burbuja flotante del carrito */}
      <Link to="/carrito" style={{ textDecoration: 'none' }}>
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          background: '#8B4513',
          color: 'white',
          width: '62px',
          height: '62px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.8rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          cursor: 'pointer',
          zIndex: 1000,
          transition: 'transform 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          🛒
          {/* Contador */}
          {cantidadCarrito > 0 && (
            <div style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              background: '#e74c3c',
              color: 'white',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid white',
            }}>
              {cantidadCarrito > 99 ? '99+' : cantidadCarrito}
            </div>
          )}
        </div>
      </Link>
    </>
  );
}

export default Header;