import { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';

function ContactForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Por favor, ingresa un email válido');
      return;
    }
    

    onSubmit(formData);
    setFormData({ nombre: '', email: '', mensaje: '' });
  };

  return (
    <section id="contacto" className="py-5 bg-white">
      <Container>
        <h2 className="text-center mb-5 display-5">Contáctanos</h2>
        <Form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '600px' }}>
          <Form.Group className="mb-3">
            <Form.Label>Nombre completo *</Form.Label>
            <Form.Control
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Mensaje *</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange} 
              required
            />
          </Form.Group>
          
          <Button variant="primary" type="submit" size="lg" className="w-100">
            Enviar Mensaje
          </Button>
        </Form>
      </Container>
    </section>
  );
}

export default ContactForm;