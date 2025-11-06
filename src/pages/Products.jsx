import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import FilterBar from '../components/FilterBar';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import Breadcrumb from '../components/Breadcrumb';
import { products } from '../data/products';

function Products({ onAddToCart, getStock }) {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceOrder, setPriceOrder] = useState('default');

  useEffect(() => {
    let result = [...products];

    // Filtrar por búsqueda
    if (searchTerm) {
      result = result.filter(p =>
        p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.categoria.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoría
    if (selectedCategory !== 'todos') {
      result = result.filter(p => p.categoria === selectedCategory);
    }

    // Ordenar por precio
    if (priceOrder === 'menor') {
      result.sort((a, b) => a.precio - b.precio);
    } else if (priceOrder === 'mayor') {
      result.sort((a, b) => b.precio - a.precio);
    }

    setFilteredProducts(result);
  }, [selectedCategory, searchTerm, priceOrder]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handlePriceSort = (order) => {
    setPriceOrder(order);
  };

  return (
    <>
      <Breadcrumb items={['Productos']} />

      <section id="productos" className="py-5 bg-light">
        <Container className="mb-4">
          <h1 className="text-center mb-4 display-4">Productos Destacados</h1>
          <p className="text-center text-muted mb-4">
            Explora nuestro catálogo de productos tecnológicos
          </p>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <SearchBar onSearch={handleSearch} />
          </div>
        </Container>

        <FilterBar 
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          onPriceSort={handlePriceSort}
        />

        <ProductGrid 
          products={filteredProducts}
          onAddToCart={onAddToCart}
          getStock={getStock}
        />
      </section>
    </>
  );
}

export default Products;