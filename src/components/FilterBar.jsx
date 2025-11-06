import { Button, ButtonGroup, Container, Form, Row, Col } from 'react-bootstrap';
import { categories } from '../data/products';

function FilterBar({ selectedCategory, onCategoryChange, onPriceSort }) {
  return (
    <Container className="mb-4">
      <Row className="align-items-center justify-content-center g-3">
        <Col xs={12} md="auto">
          <ButtonGroup>
            {categories.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'primary' : 'outline-primary'}
                onClick={() => onCategoryChange(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </ButtonGroup>
        </Col>
        <Col xs={12} md="auto">
          <Form.Select onChange={(e) => onPriceSort(e.target.value)}>
            <option value="default">Ordenar por</option>
            <option value="menor">Menor precio</option>
            <option value="mayor">Mayor precio</option>
          </Form.Select>
        </Col>
      </Row>
    </Container>
  );
}

export default FilterBar;