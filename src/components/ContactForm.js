import { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', mensaje: '' });
  const [errores, setErrores] = useState({});

  const validar = () => {
    const nuevosErrores = {};
    if (!formData.name.trim()) nuevosErrores.name = 'El nombre es obligatorio.';
    if (!formData.email.trim()) nuevosErrores.email = 'El email es obligatorio.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nuevosErrores.email = 'Email no válido.';
    if (!formData.mensaje.trim()) nuevosErrores.mensaje = 'El mensaje es obligatorio.';
    return nuevosErrores;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrores({ ...errores, [name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = validar();
    if (Object.keys(nuevosErrores).length > 0) { setErrores(nuevosErrores); return; }
    alert(`¡Gracias por contactarnos, ${formData.name}!`);
    setFormData({ name: '', email: '', mensaje: '' });
  };

  const inputStyle = { width: '100%', padding: '0.6rem', marginBottom: '0.25rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '1rem', boxSizing: 'border-box' };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px' }}>
      <h2>📬 Formulario de Contacto</h2>
      <form onSubmit={handleSubmit}>
        <label>Nombre</label>
        <input type="text" name="name" placeholder="Tu nombre" value={formData.name} onChange={handleChange} style={inputStyle} />
        {errores.name && <p style={{ color: '#c0392b', fontSize: '0.85rem' }}>{errores.name}</p>}
        <label>Email</label>
        <input type="email" name="email" placeholder="correo@ejemplo.com" value={formData.email} onChange={handleChange} style={inputStyle} />
        {errores.email && <p style={{ color: '#c0392b', fontSize: '0.85rem' }}>{errores.email}</p>}
        <label>Mensaje</label>
        <textarea name="mensaje" placeholder="Tu mensaje..." value={formData.mensaje} onChange={handleChange} rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
        {errores.mensaje && <p style={{ color: '#c0392b', fontSize: '0.85rem' }}>{errores.mensaje}</p>}
        <button type="submit" style={{ background: '#8B4513', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: '6px', cursor: 'pointer', width: '100%' }}>
          Enviar Mensaje
        </button>
      </form>
    </div>
  );
}
export default ContactForm;