import { Card, Button, Badge } from 'react-bootstrap';
import { CartPlus } from 'react-bootstrap-icons';

function ProductCard({ product, onAddToCart, currentStock }) {
  const stock = currentStock ?? product.stock;
  const formatPrice = (price) => `$${price.toLocaleString('es-CL')}`;

  return (
    <Card className="h-100 shadow-sm product-card">
      {stock > 10 && <Badge bg="success" className="position-absolute top-0 end-0 m-2" style={{ zIndex: 1 }}>Disponible</Badge>}
      <Card.Img variant="top" src={product.imagen} alt={product.nombre} style={{ height: '200px', objectFit: 'cover' }} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.nombre}</Card.Title>
        <Card.Text className="text-muted small text-capitalize">{product.categoria}</Card.Text>
        <div className="mt-auto">
          <h4 className="mb-2 text-primary">{formatPrice(product.precio)}</h4>
          <p className={`mb-2 fw-bold ${stock > 0 ? 'text-success' : 'text-danger'}`}>
            {stock > 0 ? `Stock: ${stock} unidades` : 'Sin stock'}
          </p>
          <Button variant="primary" className="w-100" onClick={() => onAddToCart(product)} disabled={!stock}>
            <CartPlus className="me-2" />{stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;