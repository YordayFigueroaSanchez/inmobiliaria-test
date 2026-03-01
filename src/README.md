# Oficina Ramírez - Portal Inmobiliario

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   └── hero/                          # Componentes de la sección hero
│   │       ├── hero-section.component.ts  # Envoltorio principal del hero
│   │       ├── search-form.component.ts   # Formulario de búsqueda con Signals
│   │       ├── featured-properties-carousel.component.ts
│   │       ├── auction-carousel.component.ts
│   │       └── index.ts                   # Exportaciones
│   ├── services/
│   │   ├── featured-properties.service.ts # API de propiedades destacadas
│   │   └── auction.service.ts             # API de remates
│   ├── models/
│   │   └── real-estate.model.ts           # Interfaces TypeScript
│   ├── pages/
│   │   ├── home/                          # Página principal
│   │   ├── search/                        # Página de búsqueda
│   │   ├── property-detail/               # Detalle de propiedad
│   │   ├── auctions/                      # Listado de remates
│   │   └── auction-detail/                # Detalle de remate
│   ├── app.component.ts                   # Componente raíz
│   └── app.routes.ts                      # Configuración de rutas
├── styles.css                              # Estilos globales
├── main.ts                                 # Punto de entrada
├── index.html                              # HTML principal
├── favicon.ico                             # Icono
└── assets/                                 # Recursos estáticos

## Configuración

### Tailwind CSS
- **Colores**: Paleta institucional con azul #003366
- **Animaciones**: Smooth transitions, skeleton loading, fade-in
- **Utilidades**: Glassmorphism (backdrop-blur, bg-white/opacity)

### Angular Features
- **Standalone Components**: Todos los componentes son standalone
- **Signals**: Estado reactivo sin RxJS
- **Lazy Loading**: Rutas con lazy loading
- **Form Validation**: Validación de formularios en SearchForm

### Services
- **FeaturedPropertiesService**: Trae propiedades de `/api/featured-properties` con reintentos
- **AuctionService**: Trae remates de `/api/upcoming-auctions` con fallback

## Características Implementadas

### Hero Section
- ✅ Imagen de fondo con overlay gradual
- ✅ Formulario de búsqueda flotante con glassmorphism
- ✅ Botones de operación (Venta/Alquiler/Remate) con micro-interacciones
- ✅ Responsive (mobile-first)
- ✅ Decorative gradient blobs

### Featured Properties
- ✅ Grid responsivo (1/2/3 columnas)
- ✅ Skeleton loading con animación
- ✅ Zoom effect en hover (desktop)
- ✅ Etiquetas y precios destacados
- ✅ Lazy loading de imágenes
- ✅ Fallback en caso de error

### Auction Carousel
- ✅ Badges dinámicos de estado (HOY/PRÓXIMAMENTE/EN CURSO)
- ✅ Navegación con botones next/prev
- ✅ Grid responsivo
- ✅ Skeleton loading
- ✅ Fallback en caso de error

## Próximas Tareas

### Testing & Accesibilidad
- [ ] 5.1 Test hero layout en viewports 375px, 640px, 768px, 1024px+
- [ ] 5.2 Test responsive grid
- [ ] 5.3 Optimizar imagen hero
- [ ] 5.4 Test lazy loading en red lenta
- [ ] 5.5 Verificar prefers-reduced-motion
- [ ] 5.6 Mobile touch gestures
- [ ] 6.1 ARIA labels
- [ ] 6.2 ARIA live regions
- [ ] 6.3 Keyboard navigation
- [ ] 6.4 axe audit
- [ ] 6.5-6.7 Unit tests

## Instalación & Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm start

# Build
npm run build

# Tests
npm test
```

## API Endpoints Esperados

- `GET /api/featured-properties` → `{ data: FeaturedProperty[], total, page, pageSize }`
- `GET /api/upcoming-auctions` → `{ data: AuctionCard[], total, page, pageSize }`
