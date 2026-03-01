# Guía de Testing y Accesibilidad

## Ejecución de Tests

### Setup Inicial
```bash
npm install
npm test
```

### Tests Unitarios
El proyecto incluye tests unitarios para:
- **SearchFormComponent**: Validación de formulario, navegación
- **FeaturedPropertiesService**: API calls, error handling, retry logic
- **AuctionService**: Cálculo de estado, API calls, fallback
- **FeaturedPropertiesCarouselComponent**: Loading states, signals, formatting
- **AuctionCarouselComponent**: Navigation, badges, date formatting

### Ejecutar Tests
```bash
# Todos los tests
npm test

# Tests en modo watch
npm test -- --watch

# Tests con cobertura
npm test -- --code-coverage

# Tests específicos
npm test -- --include='**/search-form.component.spec.ts'
```

## Accesibilidad Implementada

### ARIA Labels & Roles

#### SearchForm Component
- ✅ `aria-label` en formulario
- ✅ `aria-pressed` en botones de operación
- ✅ `aria-label` descriptivos por operación
- ✅ `aria-describedby` para hints de input
- ✅ Focus rings visibles en keyboard navigation

#### FeaturedProperties Carousel
- ✅ `aria-label` en sección principal
- ✅ `aria-live="polite"` para cambios dinámicos
- ✅ `role="article"` en tarjetas
- ✅ `role="list"` para características
- ✅ `aria-hidden="true"` en decorativos
- ✅ Focus rings en botones

#### Auction Carousel
- ✅ `aria-label` en sección
- ✅ `role="navigation"` en controles
- ✅ `role="article"` en tarjetas
- ✅ `aria-label` en status badges
- ✅ Disabled states en botones nav

### Keyboard Navigation
- ✅ Tab través de todos los elementos interactivos
- ✅ Enter para submit del formulario
- ✅ Focus visible rings en todos los botones
- ✅ Navegar carrusel con botones (mobile)

### Respeto a Preferencias del Usuario
- ✅ `prefers-reduced-motion` media query respetada
- ✅ Animaciones deshabilitadas si usuario lo prefiere
- ✅ Transiciones suaves sin JavaScript

## Testing Manual

### Responsive Testing
Viewport sizes a probar:
- Mobile: 375px (iPhone SE)
- Phone: 640px (larger phones)
- Tablet: 768px (iPad)
- Desktop: 1024px+ (large screens)

**Grid Responsiveness:**
- ✅ Mobile: 1 columna
- ✅ Tablet: 2 columnas
- ✅ Desktop: 3 columnas (properties), 4 columnas (auctions)

### Performance Testing
1. Chrome DevTools → Network Tab
   - Simular throttled connection
   - Verificar load times
   - Confirmar lazy loading

2. Lighthouse audit
   - Target: FCP < 2s
   - Target: LCP < 2.5s
   - Reporte completo

### Accesibility Audit
```bash
# Usando Chrome DevTools
1. F12 → Lighthouse
2. Seleccionar "Accessibility"
3. Generar reporte
4. Verificar WCAG AA compliance
```

## Características Testeadas

### SearchForm
- ✅ Selection de operaciones
- ✅ Input de location
- ✅ Form submission
- ✅ Route navigation
- ✅ Validación de inputs

### Featured Properties
- ✅ Carga de datos
- ✅ Skeleton loading
- ✅ Error handling
- ✅ Zoom effect en hover
- ✅ Formatting de precios
- ✅ Click navigation

### Auction Carousel
- ✅ Estado dinámico
- ✅ Navigation (next/prev)
- ✅ Badges de color
- ✅ Date formatting
- ✅ Error states
- ✅ Empty states

## Checklist de Validación

### Visual
- [ ] Hero section carga correctamente
- [ ] Imagen de fondo visible con overlay
- [ ] Texto es legible en fondo
- [ ] Buttons tienen estados hover/focus
- [ ] Cards tienen sombras y transiciones

### Interactivo
- [ ] Formulario acepta input
- [ ] Botones de operación se seleccionan
- [ ] Búsqueda navega a resultados
- [ ] Property cards navegan a detalle
- [ ] Auction carousel navega

### Responsive
- [ ] Layout en 375px (1 col)
- [ ] Layout en 768px (2 col)
- [ ] Layout en 1024px (3 col)
- [ ] Hero text legible en mobile
- [ ] Botones clickeables en touch

### Accesibilidad
- [ ] Tab navega todos los elementos
- [ ] Enter submit formulario
- [ ] Focus visible en todos los inputs
- [ ] Screen reader detecta ARIA labels
- [ ] Color contrasts cumplen WCAG AA

### Performance
- [ ] FCP < 2s
- [ ] LCP < 2.5s
- [ ] Images lazy load
- [ ] No excessive layout shifts
- [ ] Animations smooth (60fps)

## Continuous Integration

Cuando pushear código:
1. Tests automáticos ejecutan
2. Coverage reports se generan
3. Lint checks validan estilo
4. Build success confirmado

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Angular Testing Guide](https://angular.io/guide/testing)
- [Jasmine Documentation](https://jasmine.github.io/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
