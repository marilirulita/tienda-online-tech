import { useState } from 'react';
import { Search, Filter, ShoppingBag, Phone, Award, Truck, Shield, LayoutDashboard } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { LogIn, LogOut, User } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { categories, Product } from '../data/products';
import { User as UserData } from '@supabase/supabase-js';

interface ProductCatalogProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
  onViewProduct: (product: Product) => void;
  user: UserData | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  isAdmin?: boolean;
  onAdminPanel?: () => void;
}

export function ProductCatalog({ products, onAddToCart, onViewProduct, user, onOpenAuth, onLogout, isAdmin, onAdminPanel }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-purple-900">TechHub Store</h1>
                <p className="text-xs text-gray-500">Tecnología Inteligente</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 hidden sm:flex">
                <Phone className="w-4 h-4 text-purple-600" />
                <span className="text-sm">+1 (800) 555-TECH</span>
              </div>
              
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span className="max-w-[100px] truncate">{user.user_metadata?.name || user.email}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {isAdmin && (
                      <DropdownMenuItem onClick={onAdminPanel} className="cursor-pointer">
                        <LayoutDashboard className="w-4 h-4 mr-2" />
                        Panel Admin
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={onLogout} className="text-red-600 cursor-pointer">
                      <LogOut className="w-4 h-4 mr-2" />
                      Cerrar Sesión
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button onClick={onOpenAuth} className="bg-purple-600 hover:bg-purple-700">
                  <LogIn className="w-4 h-4 mr-2" />
                  Iniciar Sesión
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Tecnología Inteligente para tu Vida
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Accesorios premium y dispositivos compatibles con Alexa, Google Home y Siri
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-2">
              <Award className="w-10 h-10" />
              <p className="text-sm">Productos Originales</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Truck className="w-10 h-10" />
              <p className="text-sm">Envío Gratis +$100</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Shield className="w-10 h-10" />
              <p className="text-sm">Garantía Extendida</p>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="sm:w-auto">
            <Filter className="w-4 h-4 mr-2" />
            Filtros
          </Button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className={selectedCategory === category.id ? 'bg-purple-600 hover:bg-purple-700' : ''}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition group">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover cursor-pointer group-hover:scale-105 transition"
                  onClick={() => onViewProduct(product)}
                />
                {product.badge && (
                  <Badge className="absolute top-2 right-2 bg-orange-500">
                    {product.badge}
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <h3 
                  className="font-bold mb-1 cursor-pointer hover:text-purple-600 transition"
                  onClick={() => onViewProduct(product)}
                >
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                  {product.description}
                </p>
                <p className="text-xs text-gray-500 mb-3">{product.size}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">
                    ${product.price}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => onAddToCart(product, 1)}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <ShoppingBag className="w-4 h-4 mr-1" />
                    Agregar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 mb-2">No se encontraron productos</p>
            <p className="text-sm text-gray-500">Intenta con otra búsqueda o categoría</p>
          </div>
        )}
      </div>

      {/* Info Section */}
      <section className="bg-gray-50 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-bold mb-2">Productos Originales</h3>
              <p className="text-sm text-gray-600">
                Todos nuestros productos son 100% originales con garantía del fabricante
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-bold mb-2">Envío Rápido</h3>
              <p className="text-sm text-gray-600">
                Envío gratis en compras superiores a $100. Entrega en 2-4 días hábiles
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold mb-2">Garantía Extendida</h3>
              <p className="text-sm text-gray-600">
                Todos los productos incluyen garantía extendida y soporte técnico especializado
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">TechHub Store</h3>
              <p className="text-sm text-gray-400">
                Tu tienda de confianza para tecnología inteligente y accesorios premium.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categorías</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Accesorios Móviles</li>
                <li>Iluminación Inteligente</li>
                <li>Audio Premium</li>
                <li>Hogar Inteligente</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ayuda</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Preguntas Frecuentes</li>
                <li>Envíos y Devoluciones</li>
                <li>Garantía y Soporte</li>
                <li>Instalación y Setup</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: info@techhub.com</li>
                <li>Tel: +1 (800) 555-TECH</li>
                <li>Lun-Sab: 9:00 - 20:00</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2026 TechHub Store. Todos los derechos reservados. Compatible con Alexa, Google Home y Siri.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}