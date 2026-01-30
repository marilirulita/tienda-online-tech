'use client';

import { useState } from 'react';
import { ProductCatalog } from '../components/ProductCatalog';
import { ProductDetail } from '../components/ProductDetail';
import { ShoppingCartComponent, CartItem } from '../components/ShoppingCart';
import { CheckoutForm, OrderData } from '../components/CheckoutForm';
import { OrderConfirmation } from '../components/OrderConfirmation';
import { Product } from '../data/products';

type ViewState = 'catalog' | 'product' | 'checkout' | 'confirmation';

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewState>('catalog');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderData, setOrderData] = useState<OrderData | null>(null);

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => {
      const existingItem = prev.find(item => item.productId === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: quantity,
          image: product.image,
          size: product.size
        }
      ];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map(item =>
        item.productId === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter(item => item.productId !== productId));
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product');
  };

  const handleBackToCatalog = () => {
    setSelectedProduct(null);
    setCurrentView('catalog');
  };

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      setCurrentView('checkout');
    }
  };

  const handleBackToCart = () => {
    setCurrentView('catalog');
  };

  const handleCheckoutComplete = (data: OrderData) => {
    setOrderData(data);
    setCartItems([]);
    setCurrentView('confirmation');
  };

  const handleNewOrder = () => {
    setOrderData(null);
    setSelectedProduct(null);
    setCurrentView('catalog');
  };

  return (
    <div className="min-h-screen relative">
      {/* Shopping Cart - Fixed Position */}
      {currentView !== 'checkout' && currentView !== 'confirmation' && (
        <div className="fixed top-4 right-4 z-50">
          <ShoppingCartComponent
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckout}
          />
        </div>
      )}

      {/* Views */}
      {currentView === 'catalog' && (
        <ProductCatalog
          onAddToCart={handleAddToCart}
          onViewProduct={handleViewProduct}
        />
      )}
      {currentView === 'product' && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onBack={handleBackToCatalog}
          onAddToCart={handleAddToCart}
        />
      )}
      {currentView === 'checkout' && (
        <CheckoutForm
          cartItems={cartItems}
          onBack={handleBackToCart}
          onComplete={handleCheckoutComplete}
        />
      )}
      {currentView === 'confirmation' && orderData && (
        <OrderConfirmation
          orderData={orderData}
          onNewOrder={handleNewOrder}
        />
      )}
    </div>
  );
}
