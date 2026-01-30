import { useState } from 'react';
import { ShoppingCart, Check, ArrowLeft, Minus, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Product } from '../data/products';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductDetail({ product, onBack, onAddToCart }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a la tienda
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden p-8">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-6">
            <div>
              {product.badge && (
                <Badge className="mb-3 bg-orange-500 hover:bg-orange-600">
                  {product.badge}
                </Badge>
              )}
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <p className="text-xl text-gray-600">
                {product.description}
              </p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-green-600">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-gray-500">por unidad</span>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-sm font-semibold text-purple-900 mb-1">Especificaciones</p>
              <p className="text-sm text-purple-700">{product.size}</p>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="font-bold mb-3">Características Principales</h3>
              <div className="space-y-2">
                {product.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="bg-gray-50 rounded-lg p-6">
              <label className="block font-semibold mb-3">Cantidad</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 text-center border-x border-gray-300 py-3 focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-100 transition"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total:</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg"
            >
              {addedToCart ? (
                <>
                  <Check className="w-5 h-5 mr-2" />
                  ¡Agregado al Carrito!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Agregar al Carrito
                </>
              )}
            </Button>

            <p className="text-sm text-center text-gray-500">
              Envío gratis en compras mayores a $100 • Garantía de 1 año
            </p>
          </div>
        </div>

        {/* Product Information */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-bold mb-3">Cómo Usar</h3>
              <p className="text-sm text-gray-600">
                {product.usage}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="font-bold mb-3">Especificaciones Técnicas</h3>
              <p className="text-sm text-gray-600">
                {product.ingredients}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Compatibility Notice */}
        <Card className="mt-6 bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <h3 className="font-bold mb-2 text-purple-900">Compatibilidad Inteligente</h3>
            <ul className="text-sm text-purple-800 space-y-1">
              <li>• Compatible con Amazon Alexa, Google Home y Apple Siri</li>
              <li>• Requiere conexión WiFi 2.4GHz para productos inteligentes</li>
              <li>• App móvil gratuita disponible para iOS y Android</li>
              <li>• Todos los productos incluyen garantía del fabricante de 1 año</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}