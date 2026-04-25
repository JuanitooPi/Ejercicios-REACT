import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import ContactForm from './components/ContactForm';

function App() {
  const [carrito, setCarrito] = useState([]);

  const handleAgregar = (producto) => setCarrito([...carrito, producto]);
  const handleEliminar = (index) => setCarrito(carrito.filter((_, i) => i !== index));

  return (
    <Router>
      <Header cantidadCarrito={carrito.length} />
      <Routes>
        <Route path="/" element={<ProductList onAgregar={handleAgregar} />} />
        <Route path="/carrito" element={<Cart carrito={carrito} onEliminar={handleEliminar} />} />
        <Route path="/contacto" element={<ContactForm />} />
      </Routes>
    </Router>
  );
}

export default App;