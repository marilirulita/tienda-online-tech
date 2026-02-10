'use client';

import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { ProductCatalog } from '../components/ProductCatalog';
import { ProductDetail } from '../components/ProductDetail';
import { ShoppingCartComponent, CartItem } from '../components/ShoppingCart';
import { CheckoutForm, OrderData } from '../components/CheckoutForm';
import { OrderConfirmation } from '../components/OrderConfirmation';
import { LoginPage } from './LoginPage/page';
import { SignupPage } from './SignupPage/page';
import { AdminDashboard } from './AdminDashboard/page';
import { Product } from '../data/products';
import { api, supabase } from '../services/api';
import type { User } from '@supabase/supabase-js';

type ViewState = 'catalog' | 'product' | 'checkout' | 'confirmation' | 'admin';
type AuthState = 'none' | 'login' | 'signup';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('catalog');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<AuthState>('none');

  const isAdmin = user?.user_metadata?.role === 'admin';

  const loadProducts = async () => {
    try {
      let data = await api.getProducts();
      if (data.length === 0) {
        await api.seedProducts();
        data = await api.getProducts();
      }
      setProducts(data);
    } catch (error) {
      console.error("Failed to load products", error);
      toast.error("Error al cargar los productos. Por favor recarga la página.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setAuthView('none');
      }
    });

    loadProducts();

    return () => subscription.unsubscribe();
  }, []);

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
    toast.success(`Agregado al carrito: ${product.name}`);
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

  const handleCheckoutComplete = async (data: OrderData) => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    try {
      await api.createOrder(data, cartItems, total);
      setOrderData(data);
      setCartItems([]);
      setCurrentView('confirmation');
      toast.success("¡Pedido confirmado!");
    } catch (error) {
      console.error("Error creating order", error);
      toast.error("Hubo un problema al procesar tu pedido. Intenta nuevamente.");
    }
  };

  const handleNewOrder = () => {
    setOrderData(null);
    setSelectedProduct(null);
    setCurrentView('catalog');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Sesión cerrada correctamente");
    setCurrentView('catalog');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-purple-900 font-semibold">Cargando TechHub Store...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <Toaster position="top-center" />
      
      {authView === 'login' && (
        <LoginPage 
          onSuccess={() => setAuthView('none')}
          onRegisterClick={() => setAuthView('signup')}
          onCancel={() => setAuthView('none')}
        />
      )}

      {authView === 'signup' && (
        <SignupPage 
          onSuccess={() => setAuthView('none')}
          onLoginClick={() => setAuthView('login')}
          onCancel={() => setAuthView('none')}
        />
      )}

      {/* Shopping Cart - Fixed Position */}
      {currentView !== 'checkout' && currentView !== 'confirmation' && currentView !== 'admin' && (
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
          products={products}
          onAddToCart={handleAddToCart}
          onViewProduct={handleViewProduct}
          user={user}
          onOpenAuth={() => setAuthView('login')}
          onLogout={handleLogout}
          isAdmin={isAdmin}
          onAdminPanel={() => setCurrentView('admin')}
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
          user={user}
        />
      )}
      {currentView === 'confirmation' && orderData && (
        <OrderConfirmation
          orderData={orderData}
          onNewOrder={handleNewOrder}
        />
      )}
      {currentView === 'admin' && (
        <AdminDashboard
          onBack={() => setCurrentView('catalog')}
          onUpdate={loadProducts}
        />
      )}
    </div>
  );
}
