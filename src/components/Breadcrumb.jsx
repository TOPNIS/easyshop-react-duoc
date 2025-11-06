import { Container } from 'react-bootstrap';
import { HouseFill } from 'react-bootstrap-icons';

function Breadcrumb({ items }) {
  return (
    <div className="bg-light py-2">
      <Container>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <HouseFill className="me-1" />
              Inicio
            </li>
            {items && items.map((item, index) => (
              <li 
                key={index} 
                className={`breadcrumb-item ${index === items.length - 1 ? 'active' : ''}`}
              >
                {item}
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </div>
  );
}

export default Breadcrumb;