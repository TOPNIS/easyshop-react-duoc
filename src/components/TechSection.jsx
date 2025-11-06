import { Container, Row, Col, Card } from 'react-bootstrap';
import { CheckCircle, CurrencyDollar, Truck } from 'react-bootstrap-icons';

function TechSection() {
  const features = [
    {
      icon: <CheckCircle size={60} />,
      title: 'Stock Verificado',
      description: 'Sistema automático que garantiza disponibilidad real antes de cada compra'
    },
    {
      icon: <CurrencyDollar size={60} />,
      title: 'Precio Final Claro',
      description: 'IVA incluido desde el inicio. El precio que ves es el que pagas'
    },
    {
      icon: <Truck size={60} />,
      title: 'Entrega Express',
      description: 'Despacho en 24 horas. Seguimiento en tiempo real de tu pedido'
    }
  ];

  return (
    <section id="tecnologia" className="py-5">
      <Container>
        <h2 className="text-center mb-5 display-5">¿Por Qué Elegirnos?</h2>
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col key={index} md={4}>
              <Card className="h-100 text-center border-0 shadow-sm" style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white'
              }}>
                <Card.Body className="p-4">
                  <div className="mb-3">
                    {feature.icon}
                  </div>
                  <h3 className="mb-3">{feature.title}</h3>
                  <p>{feature.description}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default TechSection;