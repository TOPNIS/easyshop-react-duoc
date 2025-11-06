import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Modal, Button, Container, Row, Col } from 'react-bootstrap';
import { Person, Envelope, Phone, GeoAlt, BoxSeam } from 'react-bootstrap-icons';
import Header from './components/Header';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import CheckoutModal from './components/CheckoutModal';
import Home from './pages/Home';
import Products from './pages/Products';
import Loader from './components/Loader';
import ToastNotification from './components/ToastNotification';
import { useCart } from './hooks/useCart';

function App() {
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });

  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal,
    getTotalItems,
    getStock
  } = useCart();

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const id = window.location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleShowCart = () => setShowCart(true);
  const handleCloseCart = () => setShowCart(false);
  
  const handleShowCheckout = () => setShowCheckout(true);
  const handleCloseCheckout = () => setShowCheckout(false);

  const handleShowProfile = () => setShowProfile(true);
  const handleCloseProfile = () => setShowProfile(false);

  const handleAddToCart = (product) => {
    const result = addToCart(product);
    
    if (result.success) {
      setToast({ show: true, message: result.message });
    } else {
      alert(result.message);
    }
  };

  const handleCheckoutComplete = () => {
    clearCart();
    setToast({ 
      show: true, 
      message: '¡Compra realizada exitosamente!' 
    });
  };

  const handleContactSubmit = (formData) => {
    setToast({ 
      show: true, 
      message: `Gracias ${formData.nombre}, tu mensaje ha sido enviado` 
    });
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Header 
        cartItemsCount={getTotalItems()} 
        onCartClick={handleShowCart}
        onProfileClick={handleShowProfile}
      />
      
      <main className="flex-grow-1">
        <Routes>
          <Route 
            path="/" 
            element={<Home onContactSubmit={handleContactSubmit} />} 
          />
          <Route 
            path="/productos" 
            element={
              <Products 
                onAddToCart={handleAddToCart}
                getStock={getStock}
              />
            } 
          />
        </Routes>
      </main>

      <Footer />

      <CartModal
        show={showCart}
        onHide={handleCloseCart}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        total={getTotal()}
        onProceedToCheckout={handleShowCheckout}
      />

      <CheckoutModal
        show={showCheckout}
        onHide={handleCloseCheckout}
        cart={cart}
        total={getTotal()}
        onCheckoutComplete={handleCheckoutComplete}
      />

      {/* Modal de Perfil de Usuario */}
      <Modal show={showProfile} onHide={handleCloseProfile} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <Person className="me-2" size={24} />
            Perfil de Usuario
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Container>
            <div className="text-center mb-4">
              <div 
                className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: '80px', height: '80px' }}
              >
                <Person size={40} className="text-white" />
              </div>
              <h5>Usuario Demo</h5>
              <p className="text-muted">Cliente</p>
            </div>

            <Row className="g-3">
              <Col xs={12}>
                <div className="d-flex align-items-center p-3 bg-light rounded">
                  <Envelope className="me-3 text-primary" size={24} />
                  <div>
                    <small className="text-muted">Email</small>
                    <p className="mb-0">usuario@easyshop.cl</p>
                  </div>
                </div>
              </Col>

              <Col xs={12}>
                <div className="d-flex align-items-center p-3 bg-light rounded">
                  <Phone className="me-3 text-primary" size={24} />
                  <div>
                    <small className="text-muted">Teléfono</small>
                    <p className="mb-0">+56 9 1234 5678</p>
                  </div>
                </div>
              </Col>

              <Col xs={12}>
                <div className="d-flex align-items-center p-3 bg-light rounded">
                  <GeoAlt className="me-3 text-primary" size={24} />
                  <div>
                    <small className="text-muted">Dirección</small>
                    <p className="mb-0">Santiago, Chile</p>
                  </div>
                </div>
              </Col>

              <Col xs={12}>
                <div className="d-flex align-items-center p-3 bg-light rounded">
                  <BoxSeam className="me-3 text-primary" size={24} />
                  <div>
                    <small className="text-muted">Pedidos realizados</small>
                    <p className="mb-0">5 pedidos</p>
                  </div>
                </div>
              </Col>
            </Row>

            <div className="mt-4 p-3 bg-warning bg-opacity-10 border border-warning rounded">
              <p className="mb-0 small text-center">
                <strong>Nota:</strong> Esta es una versión demo. En la versión completa podrás editar tu perfil, ver historial de pedidos y más.
              </p>
            </div>
          </Container>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseProfile}>
            Cerrar
          </Button>
          <Button variant="primary">
            Editar Perfil
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastNotification
        show={toast.show}
        message={toast.message}
        onClose={() => setToast({ show: false, message: '' })}
      />
    </>
  );
}

export default App;
