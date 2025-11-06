import { Toast, ToastContainer } from 'react-bootstrap';
import { CheckCircleFill } from 'react-bootstrap-icons';

function ToastNotification({ show, message, onClose }) {
  return (
    <ToastContainer position="bottom-end" className="p-3" style={{ zIndex: 9999 }}>
      <Toast show={show} onClose={onClose} delay={3000} autohide bg="success">
        <Toast.Body className="text-white d-flex align-items-center">
          <CheckCircleFill className="me-2" size={20} />
          <strong>{message}</strong>
        </Toast.Body>
      </Toast>
    </ToastContainer>
  );
}

export default ToastNotification;