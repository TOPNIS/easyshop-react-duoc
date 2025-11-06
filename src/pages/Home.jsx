import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Truck, Shield, CreditCard, Cart } from 'react-bootstrap-icons';
import TechSection from '../components/TechSection';
import ContactForm from '../components/ContactForm';

const features = [
  { icon: Truck, title: 'Envío Rápido', text: 'Entrega en 24-48 horas en todo Chile' },
  { icon: Shield, title: 'Compra Segura', text: 'Protección en todas tus transacciones' },
  { icon: CreditCard, title: 'Múltiples Pagos', text: 'Acepta todas las tarjetas y transferencias' },
  { icon: Cart, title: 'Fácil de Usar', text: 'Interfaz intuitiva y rápida' }
];

const categories = [
  { title: 'Monitores', desc: 'Monitores Full HD y gaming' },
  { title: 'Accesorios', desc: 'Webcams, audífonos, teclados y más' }
];

function Home({ onContactSubmit }) {
  return (
    <>
      <section id="inicio" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '6rem 0', textAlign: 'center' }}>
        <Container>
          <h2 className="display-3 fw-bold mb-3">Tecnología de Última Generación</h2>
          <p className="lead mb-4 fs-4">Stock garantizado con validación en tiempo real</p>
          <Button as={Link} to="/productos" variant="light" size="lg" className="px-5 py-3">Ver Productos</Button>
        </Container>
      </section>

      <Container className="my-5 py-5">
        <h2 className="text-center mb-5 display-5">¿Por qué comprar con nosotros?</h2>
        <Row className="g-4">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Col md={3} key={i}>
              <div className="text-center">
                <Icon size={50} className="text-primary mb-3" />
                <h5>{title}</h5>
                <p className="text-muted">{text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      <Container className="mb-5 pb-5">
        <h2 className="text-center mb-4 display-5">Categorías Destacadas</h2>
        <Row className="g-4">
          {categories.map(({ title, desc }, i) => (
            <Col md={6} key={i}>
              <div className="bg-light p-5 rounded text-center h-100">
                <h3>{title}</h3>
                <p className="text-muted">{desc}</p>
                <Button as={Link} to="/productos" variant="primary">Ver {title}</Button>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      <TechSection />
      <ContactForm onSubmit={onContactSubmit} />
    </>
  );
}

export default Home;