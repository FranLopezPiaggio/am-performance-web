# DESIGN.md — AM Performance Web

Sistema de diseño vigente. Fuente de verdad para tipografía, color, layout, movimiento y voz. Cualquier página nueva debe derivar de acá en vez de inventar un tema propio.

## Género

Editorial-industrial con restricción brutalista. No "clean and modern": jerarquía dura, tipografía que manda, superficies mínimas, contenido real por encima de decoración.

## Tipografía

- Display: **Anton** (`var(--font-display)`), siempre uppercase, `tracking-tighter`, `leading-none` en headlines.
- Cuerpo: **Inter** (`var(--font-sans)`).
- Sin itálicas en headings. Sin eyebrows decorativos: una sección se identifica por su título, no por una etiqueta.
- Ellipsis tipográfica `…`, nunca `...`.

## Color

- Papel: `#050505` (`brutal-black`), único origen en `tailwind.config.cjs`.
- Acento: `#00FF00` (`neon-green`). Un solo acento cromático.
- Superficies: `bg-white/5`, bordes `border-white/10`. Sin gradientes de marca en heroes.
- Todos los colores se consumen como tokens de Tailwind; no declarar variables CSS de color en `globals.css`, no hex sueltos en componentes.
- fotografía de producto **sin `grayscale`**: el color del producto es contenido, no decoración.

## Layout

- Container: `max-w-7xl mx-auto px-4`.
- Cabezales asimétricos y distintos por página: proyectos ancla a la izquierda, showroom a la derecha con regla horizontal. Nada de `text-center mb-16` por defecto.
- Prohibida la grilla de 3 features con icono arriba. Preferir bloque destacado + lista con reglas finas, o tipografía con ritmo.
- Espaciado variable entre secciones (`py-14`, `py-16`, `py-24`), nunca el mismo padding en todas.
- Icons: Lucide únicamente, en línea con el heading, sin tiles de fondo.

## Movimiento

- Una sola entrada orquestada al cargar (hero). El contenido below-the-fold existe sin animación.
- Sin fade-up por `whileInView` ni staggers por sección.
- Transiciones explícitas (`transition-colors`, `transition-[transform,box-shadow]`), nunca `transition-all`.
- Una sola señal por hover: color de borde, o escala sutil, no ambas.
- `prefers-reduced-motion` se respeta. Todo media con autoplay lleva control visible de pausa.

## Voz y copy

- Concreto antes que inspiracional: datos, mecanismos, consecuencias. Nada de "Santuario", "sueño", "te acompañamos en cada paso" ni métricas inventadas.
- Verificar toda claim contra `src/lib/config/contact.ts` y `src/lib/config/showroom.ts`. La dirección real es Manuel Baliña 2040, Banfield.
- Sin "líderes", "certificada", "24/7" ni adjetivos de prueba sin fuente.
- Los textos editables del TrustBar viven en `site_content` y se administran en `/admin/contenido`; el fallback en `src/lib/config/site-content.ts` coincide con el seed de la migration.

## Componentes base

- `brutal-btn` / `brutal-btn-strong` / `brutal-btn-outline` en `globals.css`.
- `Navbar`, `Footer` y `TrustBar` son compartidos: una página no define su propio footer.
- Admin usa el mismo lenguaje visual (superficies `white/5`, bordes `white/10`, acento `neon-green`).

## Prohibido

Purple-gradient, glassmorphism, emojis como iconos, chrome dibujado, Lottie, Three.js, marquee de palabras sueltas, eyebrows por sección, fade-on-scroll global, grayscale de producto, CTA que apunta a un ancla inexistente.
