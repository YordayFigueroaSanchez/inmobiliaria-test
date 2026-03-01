# Spec: 01-landing-hero-experience.spec.md

## Contexto del Componente
La página de inicio de Oficina Ramirez debe transmitir tres pilares: **Trayectoria, Confianza y Agilidad**. No debe ser una simple lista de casas; debe ser un portal donde el usuario encuentre rápidamente lo que busca (Venta, Alquiler o Remates) con una estética moderna "Glassmorphism" sutil y tipografía limpia.

## Agentes Involucrados
- **frontend-design**: Responsable de la coherencia visual, animaciones de entrada y respuesta mobile-first.
- **DocGuardian**: Responsable de documentar la estructura de las interfaces de datos y el histórico de decisiones de UX.

## Requerimientos Funcionales (Gherkin)

**Escenario: Búsqueda rápida desde el Hero**
- **Given** que el usuario accede a la home.
- **When** selecciona el tipo de operación (Venta/Alquiler/Remate) y presiona "Buscar".
- **Then** el sistema debe redirigir al listado filtrado usando Angular Signals para una transición instantánea.

## Detalles de Diseño (Instrucciones para frontend-design)

### 1. Hero Section (El Impacto)
- **Fondo:** Imagen de alta calidad de una propiedad destacada o un remate icónico en Uruguay con un overlay oscuro gradual.
- **Buscador Flotante:** Un componente central con bordes redondeados (extra-large), fondo semi-transparente (blur) y sombras profundas.
- **Micro-interacciones:** Los botones de categoría (Casa, Apartamento, Terreno) deben tener un estado *hover* que eleve ligeramente el elemento.

### 2. Sección de Remates (Diferenciador)
- **Carrusel de Próximos Remates:** Cards con un "Badge" dinámico (Angular Control Flow `@if`) que muestre: "HOY", "PRÓXIMAMENTE" o "EN CURSO".
- **Datos clave:** Fecha, Hora y Local del remate destacados en negrita.

### 3. Propiedades Destacadas
- **Grid System:** 3 columnas en desktop, 1 en mobile.
- **Efecto de Carga:** Uso de *Skeleton Screens* mientras Angular SSR hidrata los datos.
- **Contenido de Card:** Foto con zoom suave al pasar el mouse, precio en color azul institucional (#003366) y etiquetas de metros cuadrados y dormitorios.

## Estructura de Datos (Instrucciones para DocGuardian)

```typescript
interface HeroSearch {
  operationType: 'VENTA' | 'ALQUILER' | 'REMATE';
  category?: string;
  department?: string; // Ej: Montevideo, Maldonado, Canelones
}

interface FeaturedProperty {
  id: string;
  title: string;
  price: number;
  currency: 'USD' | 'UYU';
  mainImage: string;
  tags: string[]; // ['Piscina', 'Garage', 'A Estrenar']
}