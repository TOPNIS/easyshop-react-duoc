import { useState, useEffect } from 'react';

export const useCart = () => {
  const [cart, setCart] = useState([]);
  const [productStocks, setProductStocks] = useState({});

  // Cargar desde localStorage al iniciar
  useEffect(() => {
    const savedCart = localStorage.getItem('easyshop-cart');
    const savedStocks = localStorage.getItem('easyshop-stocks');
    
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    if (savedStocks) {
      setProductStocks(JSON.parse(savedStocks));
    }
  }, []);

  // Guardar cart en localStorage
  useEffect(() => {
    localStorage.setItem('easyshop-cart', JSON.stringify(cart));
  }, [cart]);

  // Guardar stocks en localStorage
  useEffect(() => {
    localStorage.setItem('easyshop-stocks', JSON.stringify(productStocks));
  }, [productStocks]);

  // Obtener stock actual
  const getStock = (productId, originalStock) => {
    return productStocks[productId] !== undefined ? productStocks[productId] : originalStock;
  };

  // Agregar al carrito
  const addToCart = (product) => {
    const currentStock = getStock(product.id, product.stock);
    
    if (currentStock <= 0) {
      return { success: false, message: 'No hay stock disponible' };
    }

    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      if (existingItem.cantidad >= currentStock) {
        return { success: false, message: 'No hay más stock disponible' };
      }
      
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, cantidad: 1 }]);
    }

    setProductStocks(prev => ({
      ...prev,
      [product.id]: currentStock - 1
    }));

    return { success: true, message: 'Producto agregado al carrito' };
  };

  // Remover del carrito
  const removeFromCart = (productId) => {
    const item = cart.find(item => item.id === productId);
    if (item) {
      const currentStock = getStock(productId, item.stock);
      setProductStocks(prev => ({
        ...prev,
        [productId]: currentStock + item.cantidad
      }));
      
      setCart(cart.filter(item => item.id !== productId));
    }
  };

  // Actualizar cantidad
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const item = cart.find(item => item.id === productId);
    if (!item) return;

    const currentStock = getStock(productId, item.stock);
    const difference = quantity - item.cantidad;

    if (difference > 0 && currentStock < difference) {
      return { success: false, message: 'No hay suficiente stock' };
    }

    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, cantidad: quantity }
        : item
    ));

    setProductStocks(prev => ({
      ...prev,
      [productId]: currentStock - difference
    }));

    return { success: true };
  };

  // Limpiar carrito
  const clearCart = () => {
    cart.forEach(item => {
      const currentStock = getStock(item.id, item.stock);
      setProductStocks(prev => ({
        ...prev,
        [item.id]: currentStock + item.cantidad
      }));
    });
    
    setCart([]);
  };

  // Calcular total
  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  };

  // Total de items
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.cantidad, 0);
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal,
    getTotalItems,
    getStock
  };
};