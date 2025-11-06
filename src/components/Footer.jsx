import { Container, Row, Col } from 'react-bootstrap';
import { Envelope, Phone } from 'react-bootstrap-icons';

function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto py-4">
      <Container>
        <Row className="g-4">
          <Col md={4}>
            <h4 className="mb-3">EasyShop</h4>
            <p>Tu tienda de tecnología de confianza</p>
          </Col>
          
          <Col md={4}>
            <h5 className="mb-3">Enlaces</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#productos" className="text-white text-decoration-none">
                  Productos
                </a>
              </li>
              <li className="mb-2">
                <a href="#tecnologia" className="text-white text-decoration-none">
                  Ventajas
                </a>
              </li>
              <li className="mb-2">
                <a href="#contacto" className="text-white text-decoration-none">
                  Contacto
                </a>
              </li>
            </ul>
          </Col> 
          
          <Col md={4}>
            <h5 className="mb-3">Contacto</h5>
            <p className="mb-2">
              <Envelope className="me-2" />
              info@easyshop.cl
            </p>
            <p className="mb-0">
              <Phone className="me-2" />
              +56 9 1234 5678
            </p>
          </Col>
        </Row>
        
        <hr className="my-4 bg-light" />
        
        <div className="text-center">
          <p className="mb-0">© 2025 EasyShop - Tecnología con Garantía</p>
          <p className="mb-0 text-muted small mt-2">
            Desarrollado por Junior Altidor - DuocUC
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;