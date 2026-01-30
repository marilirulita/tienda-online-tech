import { CheckCircle, Package, Mail, Printer } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import type { OrderData } from './CheckoutForm';
import { generateOrderNumber, generateEstimatedDelivery } from './orderNumber';

interface OrderConfirmationProps {
  orderData: OrderData;
  onNewOrder: () => void;
}

export function OrderConfirmation({ orderData, onNewOrder }: OrderConfirmationProps) {
  const orderNumber = generateOrderNumber();
  const estimatedDelivery = generateEstimatedDelivery();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ¡Pedido Confirmado!
          </h1>
          <p className="text-gray-600">
            Gracias por tu compra. Hemos recibido tu pedido y lo estamos preparando.
          </p>
        </div>

        {/* Order Details */}
        <div className="space-y-6">
          {/* Order Number & Status */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Número de Pedido</CardTitle>
                <Badge className="bg-green-100 text-green-800">
                  Confirmado
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">{orderNumber}</p>
              <p className="text-sm text-gray-600 mt-2">
                Se ha enviado un correo de confirmación a: {orderData.shipping.email}
              </p>
            </CardContent>
          </Card>

          {/* Estimated Delivery */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-600" />
                Información de Entrega
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Fecha estimada de entrega:</p>
                <p className="font-semibold capitalize">{estimatedDelivery}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Dirección de envío:</p>
                <div className="text-sm">
                  <p className="font-semibold">{orderData.shipping.fullName}</p>
                  <p>{orderData.shipping.address}</p>
                  <p>
                    {orderData.shipping.city}, {orderData.shipping.state} {orderData.shipping.zipCode}
                  </p>
                  <p>{orderData.shipping.country}</p>
                  <p className="mt-2 text-gray-600">
                    Tel: {orderData.shipping.phone}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Resumen del Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {orderData.items.map((item) => (
                  <div key={item.productId} className="flex gap-4 pb-3 border-b">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-600">{item.size}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Cantidad: {item.quantity}
                      </p>
                      <p className="text-sm font-semibold text-blue-600 mt-1">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">
                    ${orderData.items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Envío</span>
                  <span className="font-semibold">
                    {orderData.total >= 100 ? (
                      <span className="text-green-600">GRATIS</span>
                    ) : (
                      '$15.00'
                    )}
                  </span>
                </div>
                <div className="pt-2 border-t flex justify-between">
                  <span className="font-bold">Total Pagado</span>
                  <span className="font-bold text-green-600 text-xl">
                    ${orderData.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600 mb-1">Método de pago:</p>
                <p className="text-sm font-semibold">
                  •••• •••• •••• {orderData.payment.cardNumber.slice(-4)}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-purple-600" />
                Próximos Pasos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs">
                    1
                  </span>
                  <div>
                    <p className="font-semibold">Confirmación por Email</p>
                    <p className="text-gray-600">
                      Recibirás un correo con los detalles completos de tu pedido.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs">
                    2
                  </span>
                  <div>
                    <p className="font-semibold">Preparación del Pedido</p>
                    <p className="text-gray-600">
                      Procesaremos tu pedido en las próximas 24 horas.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs">
                    3
                  </span>
                  <div>
                    <p className="font-semibold">Número de Rastreo</p>
                    <p className="text-gray-600">
                      Te enviaremos el número de rastreo una vez que el pedido sea enviado.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs">
                    4
                  </span>
                  <div>
                    <p className="font-semibold">Entrega</p>
                    <p className="text-gray-600">
                      Recibirás tu pedido en la fecha estimada de entrega.
                    </p>
                  </div>
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handlePrint}
              variant="outline"
              className="flex-1"
            >
              <Printer className="w-4 h-4 mr-2" />
              Imprimir Confirmación
            </Button>
            <Button
              onClick={onNewOrder}
              className="flex-1 bg-purple-600 hover:bg-purple-700"
            >
              Seguir Comprando
            </Button>
          </div>

          {/* Support */}
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">¿Necesitas Ayuda?</h3>
              <p className="text-sm text-gray-600 mb-3">
                Si tienes alguna pregunta sobre tu pedido, no dudes en contactarnos:
              </p>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-semibold">Email:</span> soporte@techhub.com
                </p>
                <p>
                  <span className="font-semibold">Teléfono:</span> +1 (800) 555-TECH
                </p>
                <p>
                  <span className="font-semibold">Horario:</span> Lunes a Sábado, 9:00 AM - 8:00 PM
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}