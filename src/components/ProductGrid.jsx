import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';

function ProductGrid({ products, onAddToCart, getStock }) {
  if (products.length === 0) {
    return (
      <Container className="text-center py-5">
        <p className="text-muted fs-5">No se encontraron productos</p>
      </Container>
    );
  }

  return (
    <Container>
      <Row xs={1} md={2} lg={3} xl={4} className="g-4">
        {products.map(product => (
          <Col key={product.id}>
            <ProductCard 
              product={product} 
              onAddToCart={onAddToCart}
              currentStock={getStock(product.id, product.stock)}
            />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductGrid;