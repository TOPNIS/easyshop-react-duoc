import { useState } from 'react';
import { Modal, Button, Form, Row, Col, Alert } from 'react-bootstrap';
import { CreditCard, Truck, Shop, CheckCircleFill } from 'react-bootstrap-icons';

function CheckoutModal({ show, onHide, cart, total, onCheckoutComplete }) {
  const [step, setStep] = useState(1); // 1: formulario, 2: éxito
  const [deliveryMethod, setDeliveryMethod] = useState('retiro');
  const [paymentMethod, setPaymentMethod] = useState('tarjeta');
  
  const [formData, setFormData] = useState({
    nombre: '',
    rut: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    region: ''
  });

  const shippingCost = deliveryMethod === 'despacho' ? 3000 : 0;
  const finalTotal = total + shippingCost;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación básica
    if (!formData.nombre || !formData.email || !formData.telefono) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    if (deliveryMethod === 'despacho' && (!formData.direccion || !formData.ciudad || !formData.region)) {
      alert('Por favor completa los datos de despacho');
      return;
    }

    // Mostrar paso de éxito
    setStep(2);

    // Después de 3 segundos, completar la compra
    setTimeout(() => {
      onCheckoutComplete();
      handleClose();
    }, 3000);
  };

  const handleClose = () => {
    setStep(1);
    setDeliveryMethod('retiro');
    setPaymentMethod('tarjeta');
    setFormData({
      nombre: '',
      rut: '',
      email: '',
      telefono: '',
      direccion: '',
      ciudad: '',
      region: ''
    });
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <CreditCard className="me-2" />
          Finalizar Compra
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {step === 1 ? (
          <Form onSubmit={handleSubmit}>
            <Row>
              {/* Columna Izquierda - Formulario */}
              <Col md={7}>
                <h5 className="mb-3">Datos de Contacto</h5>
                
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Nombre Completo *</Form.Label>
                      <Form.Control
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>RUT *</Form.Label>
                      <Form.Control
                        type="text"
                        name="rut"
                        value={formData.rut}
                        onChange={handleInputChange}
                        placeholder="12.345.678-9"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Teléfono *</Form.Label>
                      <Form.Control
                        type="tel"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleInputChange}
                        placeholder="+56 9 1234 5678"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <h5 className="mb-3 mt-4">Método de Entrega</h5>
                
                <div className="d-flex gap-3 mb-3">
                  <div 
                    className={`border rounded p-3 flex-fill text-center ${deliveryMethod === 'retiro' ? 'border-primary bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setDeliveryMethod('retiro')}
                  >
                    <Form.Check
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'retiro'}
                      onChange={() => setDeliveryMethod('retiro')}
                      label={
                        <div>
                          <Shop size={30} className="d-block mx-auto mb-2" />
                          <strong>Retiro en Tienda</strong>
                          <p className="mb-0 small text-success">Gratis</p>
                        </div>
                      }
                    />
                  </div>

                  <div 
                    className={`border rounded p-3 flex-fill text-center ${deliveryMethod === 'despacho' ? 'border-primary bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setDeliveryMethod('despacho')}
                  >
                    <Form.Check
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'despacho'}
                      onChange={() => setDeliveryMethod('despacho')}
                      label={
                        <div>
                          <Truck size={30} className="d-block mx-auto mb-2" />
                          <strong>Despacho a Domicilio</strong>
                          <p className="mb-0 small text-primary">+ $3.000</p>
                        </div>
                      }
                    />
                  </div>
                </div>

                {deliveryMethod === 'despacho' && (
                  <div className="bg-light p-3 rounded mb-3">
                    <Form.Group className="mb-3">
                      <Form.Label>Dirección *</Form.Label>
                      <Form.Control
                        type="text"
                        name="direccion"
                        value={formData.direccion}
                        onChange={handleInputChange}
                        placeholder="Calle, número, depto/casa"
                        required={deliveryMethod === 'despacho'}
                      />
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Ciudad *</Form.Label>
                          <Form.Control
                            type="text"
                            name="ciudad"
                            value={formData.ciudad}
                            onChange={handleInputChange}
                            required={deliveryMethod === 'despacho'}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Región *</Form.Label>
                          <Form.Select
                            name="region"
                            value={formData.region}
                            onChange={handleInputChange}
                            required={deliveryMethod === 'despacho'}
                          >
                            <option value="">Selecciona región</option>
                            <option value="metropolitana">Metropolitana</option>
                            <option value="valparaiso">Valparaíso</option>
                            <option value="biobio">Biobío</option>
                            <option value="araucania">Araucanía</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                    </Row>
                  </div>
                )}

                <h5 className="mb-3 mt-4">Método de Pago</h5>
                
                <div className="d-flex gap-3 mb-3">
                  <div 
                    className={`border rounded p-3 flex-fill text-center ${paymentMethod === 'tarjeta' ? 'border-primary bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setPaymentMethod('tarjeta')}
                  >
                    <Form.Check
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'tarjeta'}
                      onChange={() => setPaymentMethod('tarjeta')}
                      label={
                        <div>
                          <CreditCard size={30} className="d-block mx-auto mb-2" />
                          <strong>Tarjeta</strong>
                        </div>
                      }
                    />
                  </div>

                  <div 
                    className={`border rounded p-3 flex-fill text-center ${paymentMethod === 'transferencia' ? 'border-primary bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setPaymentMethod('transferencia')}
                  >
                    <Form.Check
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'transferencia'}
                      onChange={() => setPaymentMethod('transferencia')}
                      label={
                        <div>
                          <CreditCard size={30} className="d-block mx-auto mb-2" />
                          <strong>Transferencia</strong>
                        </div>
                      }
                    />
                  </div>
                </div>
              </Col>

              {/* Columna Derecha - Resumen */}
              <Col md={5}>
                <div className="bg-light p-3 rounded">
                  <h5 className="mb-3">Resumen del Pedido</h5>
                  
                  <div style={{ maxHeight: '200px', overflowY: 'auto' }} className="mb-3">
                    {cart.map(item => (
                      <div key={item.id} className="d-flex justify-content-between mb-2 pb-2 border-bottom">
                        <div className="small">
                          <strong>{item.nombre}</strong>
                          <br />
                          <span className="text-muted">x{item.cantidad}</span>
                        </div>
                        <div className="small">
                          {formatPrice(item.precio * item.cantidad)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-top pt-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span>Subtotal:</span>
                      <strong>{formatPrice(total)}</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Envío:</span>
                      <strong className={shippingCost === 0 ? 'text-success' : ''}>
                        {shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}
                      </strong>
                    </div>
                    <div className="d-flex justify-content-between pt-2 border-top">
                      <h5>Total a Pagar:</h5>
                      <h5 className="text-primary">{formatPrice(finalTotal)}</h5>
                    </div>
                  </div>
                </div>

                <Button type="submit" variant="success" size="lg" className="w-100 mt-3">
                  Pagar Ahora
                </Button>
              </Col>
            </Row>
          </Form>
        ) : (
          <div className="text-center py-5">
            <CheckCircleFill size={80} className="text-success mb-4" />
            <h3>¡Compra realizada con éxito!</h3>
            <p className="text-muted">Gracias por tu compra, {formData.nombre}</p>
            <p className="text-muted">Recibirás un email de confirmación en {formData.email}</p>
            <p className="fw-bold">Total pagado: {formatPrice(finalTotal)}</p>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
}

export default CheckoutModal;