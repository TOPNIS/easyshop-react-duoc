import { Navbar, Container, Nav, Badge, Button } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Cart, Lightning, Person } from 'react-bootstrap-icons';

function Header({ cartItemsCount, onCartClick, onProfileClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollTo = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scrollToSection(sectionId);
      }, 100);
    } else {
      scrollToSection(sectionId);
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Navbar variant="dark" expand="lg" className="mb-0" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <Lightning size={28} />
          <strong style={{ fontSize: '1.5rem' }}>EasyShop</strong>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" active={location.pathname === '/'}>
              Inicio
            </Nav.Link>
            <Nav.Link as={Link} to="/productos" active={location.pathname === '/productos'}>
              Productos
            </Nav.Link>
            <Nav.Link onClick={() => handleScrollTo('tecnologia')}>
              Ventajas
            </Nav.Link>
            <Nav.Link onClick={() => handleScrollTo('contacto')}>
              Contacto
            </Nav.Link>
          </Nav>
          
          <Nav className="align-items-center gap-2">
            <Button 
              variant="light" 
              size="sm" 
              className="rounded-circle" 
              style={{ width: '40px', height: '40px' }}
              onClick={onProfileClick}
            >
              <Person size={20} />
            </Button>
            
            <Button 
              variant="light" 
              size="sm" 
              className="rounded-circle position-relative" 
              style={{ width: '40px', height: '40px' }}
              onClick={onCartClick}
            >
              <Cart size={20} />
              {cartItemsCount > 0 && (
                <Badge 
                  bg="danger" 
                  pill 
                  className="position-absolute top-0 start-100 translate-middle"
                  style={{ fontSize: '0.7rem' }}
                >
                  {cartItemsCount}
                </Badge>
              )}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;