import { Modal, Button, ListGroup, Badge, Row, Col } from 'react-bootstrap';
import { Trash, Plus, Dash } from 'react-bootstrap-icons';

function CartModal({ show, onHide, cart, onUpdateQuantity, onRemoveItem, onClearCart, total, onProceedToCheckout }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Tu carrito está vacío');
      return;
    }
    onHide(); // Cerrar el carrito
    onProceedToCheckout(); // Abrir el checkout
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Carrito de Compras</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {cart.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted">Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            <ListGroup variant="flush">
              {cart.map(item => (
                <ListGroup.Item key={item.id}>
                  <Row className="align-items-center">
                    <Col xs={3}>
                      <img 
                        src={item.imagen} 
                        alt={item.nombre}
                        className="img-fluid rounded"
                      />
                    </Col>
                    <Col xs={4}>
                      <h6 className="mb-1">{item.nombre}</h6>
                      <small className="text-muted">{formatPrice(item.precio)}</small>
                    </Col>
                    <Col xs={3}>
                      <div className="d-flex align-items-center justify-content-center">
                        <Button 
                          size="sm" 
                          variant="outline-secondary"
                          onClick={() => onUpdateQuantity(item.id, item.cantidad - 1)}
                        >
                          <Dash />
                        </Button>
                        <Badge bg="secondary" className="mx-2 px-3">
                          {item.cantidad}
                        </Badge>
                        <Button 
                          size="sm" 
                          variant="outline-secondary"
                          onClick={() => onUpdateQuantity(item.id, item.cantidad + 1)}
                          disabled={item.cantidad >= item.stock}
                        >
                          <Plus />
                        </Button>
                      </div>
                    </Col>
                    <Col xs={2} className="text-end">
                      <div className="mb-2">
                        <strong>{formatPrice(item.precio * item.cantidad)}</strong>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline-danger"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        <Trash />
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
            <div className="mt-3 pt-3 border-top">
              <Row>
                <Col>
                  <h5>Total:</h5>
                </Col>
                <Col className="text-end">
                  <h5 className="text-primary">{formatPrice(total)}</h5>
                </Col>
              </Row>
            </div>
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        {cart.length > 0 && (
          <>
            <Button variant="outline-danger" onClick={onClearCart}>
              Vaciar Carrito
            </Button>
            <Button variant="success" onClick={handleCheckout}>
              Proceder al Pago
            </Button>
          </>
        )}
        <Button variant="secondary" onClick={onHide}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default CartModal;