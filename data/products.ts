export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'movil' | 'iluminacion' | 'audio' | 'hogar' | 'carga' | 'seguridad';
  badge?: string;
  benefits: string[];
  usage: string;
  ingredients: string;
  size: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Funda Magnética MagSafe',
    description: 'Funda ultra delgada compatible con carga inalámbrica',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1726763581169-e7643070cf64?w=800&q=80',
    category: 'movil',
    badge: 'Más Vendido',
    size: 'Compatible con iPhone 12-15',
    benefits: [
      'Imanes ultra fuertes para MagSafe',
      'Protección militar contra caídas',
      'Bordes elevados para proteger pantalla y cámara',
      'Compatible con carga inalámbrica a máxima velocidad'
    ],
    usage: 'Coloca tu iPhone en la funda hasta escuchar el click. Compatible con todos los accesorios MagSafe.',
    ingredients: 'Material: Policarbonato premium + TPU, imanes N52 de neodimio, certificación MIL-STD-810G.'
  },
  {
    id: '2',
    name: 'Luces LED Inteligentes RGB',
    description: 'Tira LED de 5 metros con 16 millones de colores',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1614696131965-cc559b1ecad1?w=800&q=80',
    category: 'iluminacion',
    badge: 'Compatible Alexa',
    size: '5 metros / 150 LEDs',
    benefits: [
      'Control por voz con Alexa, Google Home y Siri',
      '16 millones de colores y modos de escena',
      'Sincronización con música y ritmo',
      'Programación de horarios y rutinas'
    ],
    usage: 'Conecta la tira LED a la corriente, descarga la app, conecta a WiFi y vincula con tu asistente de voz favorito.',
    ingredients: 'Especificaciones: LED SMD 5050, WiFi 2.4GHz, 12V DC, IP65 resistente al agua, adhesivo 3M.'
  },
  {
    id: '3',
    name: 'Audífonos Bluetooth Pro',
    description: 'Earbuds con cancelación de ruido activa',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&q=80',
    category: 'audio',
    badge: 'Premium',
    size: 'Con estuche de carga',
    benefits: [
      'Cancelación de ruido activa ANC',
      '30 horas de batería con estuche',
      'Resistencia al agua IPX7',
      'Audio espacial y modo ambiente'
    ],
    usage: 'Saca los audífonos del estuche y se conectarán automáticamente. Usa los controles táctiles para música y llamadas.',
    ingredients: 'Tecnología: Bluetooth 5.3, drivers de 13mm, chip de audio avanzado, 4 micrófonos con reducción de ruido.'
  },
  {
    id: '4',
    name: 'Cargador Inalámbrico 3 en 1',
    description: 'Estación de carga para iPhone, Watch y AirPods',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1603674554159-b62f6febbce5?w=800&q=80',
    category: 'carga',
    size: 'Estación plegable',
    benefits: [
      'Carga 3 dispositivos simultáneamente',
      'Carga rápida de 15W para iPhone',
      'Diseño plegable para viajes',
      'Protección contra sobrecalentamiento'
    ],
    usage: 'Conecta la estación a la corriente y coloca tus dispositivos sobre las zonas de carga. LED indica el estado.',
    ingredients: 'Especificaciones: Entrada USB-C, salida 15W/5W/2.5W, certificación Qi, materiales antideslizantes.'
  },
  {
    id: '5',
    name: 'Bombilla Inteligente WiFi',
    description: 'Foco LED multicolor con control por voz',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1614696131965-cc559b1ecad1?w=800&q=80',
    category: 'iluminacion',
    badge: 'Nuevo',
    size: 'E26/E27 - 9W',
    benefits: [
      'Compatible con Alexa, Google y Siri',
      'Ajuste de temperatura de color 2700K-6500K',
      'Programación y automatización',
      'Bajo consumo con 25,000 horas de vida'
    ],
    usage: 'Enrosca el foco en cualquier lámpara, descarga la app, conecta a WiFi 2.4GHz y vincula con tu asistente.',
    ingredients: 'Especificaciones: LED 9W (equivale 60W), 800 lumens, WiFi 2.4GHz, sin hub requerido.'
  },
  {
    id: '6',
    name: 'Power Bank 20000mAh',
    description: 'Batería portátil de carga rápida 65W',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1574494462163-91285e2386c4?w=800&q=80',
    category: 'carga',
    size: '20000mAh / 74Wh',
    benefits: [
      'Carga rápida de 65W PD 3.0',
      'Puede cargar laptops y tablets',
      '3 puertos USB (2x USB-C + 1x USB-A)',
      'Pantalla LED muestra batería restante'
    ],
    usage: 'Carga el power bank completamente. Conecta tus dispositivos con cable USB-C o USB-A para carga rápida.',
    ingredients: 'Especificaciones: Batería litio polímero, USB-C PD 65W, USB-A QC 3.0, protección múltiple.'
  },
  {
    id: '7',
    name: 'Enchufe Inteligente Mini',
    description: 'Smart plug con monitor de consumo energético',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=800&q=80',
    category: 'hogar',
    badge: 'Mejor Precio',
    size: 'Pack de 2 unidades',
    benefits: [
      'Control remoto desde cualquier lugar',
      'Compatible con Alexa y Google Home',
      'Monitoreo de consumo eléctrico en tiempo real',
      'Temporizador y programación de rutinas'
    ],
    usage: 'Conecta el enchufe a la toma de corriente, conecta a WiFi mediante la app y controla por voz o app.',
    ingredients: 'Especificaciones: WiFi 2.4GHz, máximo 15A/1800W, certificación ETL, tamaño compacto.'
  },
  {
    id: '8',
    name: 'Cable USB-C Trenzado 3 Pack',
    description: 'Cables de carga rápida ultra resistentes',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1603674554159-b62f6febbce5?w=800&q=80',
    category: 'carga',
    size: '1m + 2m + 3m',
    benefits: [
      'Nylon trenzado militar ultra resistente',
      'Soporta 10,000+ flexiones',
      'Carga rápida PD 3.0 hasta 100W',
      'Transferencia de datos USB 3.1'
    ],
    usage: 'Conecta el cable entre tu dispositivo y el cargador. Soporta carga rápida y transferencia de archivos.',
    ingredients: 'Materiales: Nylon balístico, conectores de aluminio, chips E-Marker certificados USB-IF.'
  },
  {
    id: '9',
    name: 'Soporte Magnético para Auto',
    description: 'Holder de ventilación con rotación 360°',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1726763581169-e7643070cf64?w=800&q=80',
    category: 'movil',
    size: 'Universal',
    benefits: [
      'Imanes ultra fuertes N52',
      'Rotación 360° y ajuste de ángulo',
      'Compatible con MagSafe y placas incluidas',
      'Instalación sin herramientas'
    ],
    usage: 'Instala el soporte en la ventilación del auto. Coloca la placa magnética en tu funda o usa MagSafe directo.',
    ingredients: 'Materiales: Aluminio aeroespacial, imanes neodimio N52, clip de ventilación reforzado.'
  },
  {
    id: '10',
    name: 'Teclado Mecánico RGB Gaming',
    description: 'Teclado inalámbrico con switches mecánicos',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=800&q=80',
    category: 'hogar',
    badge: 'Gaming',
    size: 'Formato TKL 87 teclas',
    benefits: [
      'Switches mecánicos hot-swappable',
      'Doble conexión: Bluetooth y cable',
      'Iluminación RGB personalizable',
      'Batería de 3000mAh dura 200 horas'
    ],
    usage: 'Conecta por Bluetooth o cable USB-C. Personaliza la iluminación RGB con software o atajos de teclado.',
    ingredients: 'Especificaciones: Switches mecánicos, Bluetooth 5.1, polling 1000Hz, teclas PBT doubleshot.'
  },
  {
    id: '11',
    name: 'Webcam 4K con Ring Light',
    description: 'Cámara web con luz LED integrada y micrófonos',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=800&q=80',
    category: 'hogar',
    size: '4K Ultra HD',
    benefits: [
      'Resolución 4K a 30fps / 1080p a 60fps',
      'Ring light con 3 niveles de brillo',
      'Doble micrófono con cancelación de ruido',
      'Autoenfoque y corrección de luz automática'
    ],
    usage: 'Conecta la webcam por USB a tu computadora. Ajusta el ring light según necesites. Plug and play.',
    ingredients: 'Especificaciones: Sensor CMOS 8MP, lente 90° FOV, USB 3.0, compatible Windows/Mac/Chrome OS.'
  },
  {
    id: '12',
    name: 'Mousepad Inalámbrico RGB',
    description: 'Alfombrilla con carga Qi y efectos LED',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1603674554159-b62f6febbce5?w=800&q=80',
    category: 'carga',
    badge: 'Innovador',
    size: '80cm x 30cm',
    benefits: [
      'Carga inalámbrica Qi integrada',
      '10 modos de iluminación RGB',
      'Superficie de tela suave y base antideslizante',
      'Bordes cosidos para mayor durabilidad'
    ],
    usage: 'Conecta el mousepad a USB. Coloca tu teléfono compatible con Qi en la zona de carga. Cambia modos RGB.',
    ingredients: 'Materiales: Superficie de tela micro-texturizada, base de goma natural, carga 10W, USB powered.'
  },
  {
    id: '13',
    name: 'Adaptador USB-C Hub 7 en 1',
    description: 'Hub multipuerto para laptops y tablets',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1603674554159-b62f6febbce5?w=800&q=80',
    category: 'movil',
    size: '7 puertos',
    benefits: [
      'HDMI 4K, 2x USB 3.0, USB-C PD, lector SD/microSD',
      'Carga pass-through de 100W',
      'Transferencia de datos hasta 5Gbps',
      'Diseño aluminio compacto portátil'
    ],
    usage: 'Conecta el hub a tu laptop o tablet USB-C. Todos los puertos funcionan simultáneamente.',
    ingredients: 'Puertos: HDMI 4K@30Hz, 2x USB-A 3.0, USB-C PD 100W, SD/microSD UHS-I, Ethernet opcional.'
  },
  {
    id: '14',
    name: 'Altavoz Bluetooth Portátil',
    description: 'Speaker resistente al agua con 20h de batería',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&q=80',
    category: 'audio',
    badge: 'Outdoor',
    size: 'Portátil compacto',
    benefits: [
      'Resistencia al agua IP67',
      '20 horas de reproducción continua',
      'Emparejamiento estéreo TWS',
      'Micrófono integrado para llamadas'
    ],
    usage: 'Enciende el altavoz y conecta por Bluetooth. Resistente a agua y polvo, perfecto para exteriores.',
    ingredients: 'Especificaciones: Bluetooth 5.0, 2x drivers 10W, batería 5000mAh, rango 30m, aux 3.5mm.'
  },
  {
    id: '15',
    name: 'Protector Pantalla Vidrio Templado',
    description: 'Pack de 3 protectores con instalación fácil',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1726763581169-e7643070cf64?w=800&q=80',
    category: 'movil',
    size: 'Pack de 3 unidades',
    benefits: [
      'Vidrio templado 9H ultra resistente',
      'Instalación sin burbujas con guía',
      'Recubrimiento oleofóbico anti-huellas',
      'Protección total borde a borde'
    ],
    usage: 'Limpia la pantalla, alinea el protector con la guía incluida y presiona. Sin burbujas garantizado.',
    ingredients: 'Material: Vidrio templado japonés 9H, 0.33mm grosor, revestimiento oleofóbico, adhesivo premium.'
  }
];

export const categories = [
  { id: 'todos', name: 'Todos los Productos' },
  { id: 'movil', name: 'Accesorios Móviles' },
  { id: 'iluminacion', name: 'Iluminación Inteligente' },
  { id: 'audio', name: 'Audio' },
  { id: 'hogar', name: 'Hogar Inteligente' },
  { id: 'carga', name: 'Carga y Energía' },
  { id: 'seguridad', name: 'Seguridad' }
];
