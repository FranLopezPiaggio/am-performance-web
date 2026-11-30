# LECCIONES — AMPerformance Web

## 2026-11-13 · TASK-008 · lección

**Qué pasó:** El `<video>` del hero se renderizaba con poster pero nunca cargaba: faltaba el prop `src`. Se detectó con el fondo azul de debug + script Playwright que reportaba `readyState: 0, currentSrc: ''`. Además, React no hidrata el atributo `muted` (issue #10389), y los constants referenciaban imágenes que nunca existieron (404 silenciosos, incluido el placeholder `download.jpg` de la DB).

**Por qué:** Los elementos de media no fallan ruidosamente — un video sin `src` se ve como imagen congelada (el poster) y un fondo CSS inexistente solo 404ea en el network tab. El ojo humano no alcanza; hace falta un test de browser que afirme reproducción real.

**Regla nueva:**
- Toda integración de media se verifica con un script headless (`scripts/verify-hero.mjs`): assert de `currentTime` avanzando + 0 recursos 404, no solo presencia del tag.
- Al usar `<video>` en React: `src` explícito SIEMPRE, y `muted` por ref en `useEffect` (quirk de hidratación).
- Debug de media: fondo de color distintivo (azul) detrás del elemento — si se ve el color, el media no está cargando.
- Los assets referenciados por constants deben existir en disco: verificar con un script (glob) antes de commitear.

## 2026-11-30 · anti-slop-critical · lección

**Qué pasó:** Auditoría Hallmark/no-ai-slop encontró 3 fallos critical en `/proyectos` y `/showroom`: el mismo esqueleto en ambas páginas (hero → cabezal centrado → grilla de features → CTA centrado), la grilla de 3 columnas con parche `col-span-2`, y un CTA final con `href="#contacto"` apuntando a un `id` que no existía en el DOM. Se corrigió con layouts asimétricos distintos por página (proyectos = documento con cabezales a la izquierda y lista tipográfica; showroom = cabezales anclados a la derecha), iconos inline en vez de tiles, y ancla real con `scroll-mt-28`.

**Por qué:** El ancla rota no falla ruidosamente: el click ocurre, no pasa nada, y ningún test unitario lo cubre. La simetría es el fingerprint estructural más fuerte de una página generada: dos secciones con el mismo `text-center mb-16` y `py-24` se leen como la misma página con el copy cambiado, aunque el color y la tipografía estén bien.

**Regla nueva:**
- Todo `href="#..."` debe tener su `id` correspondiente en el mismo árbol; verificar con grep antes de cerrar.
- Dos páginas distintas no pueden compartir el mismo patrón de cabezal ni el mismo espaciado: alternar anclaje y ritmo.
- `make gates` no existe en el Makefile de este repo: correr `npm run lint && npm test && npm run build`.

## 2026-11-30 · quitar-planos-3d · lección

**Qué pasó:** Al pedir que se quitara el contenido sobre planos 3D, había cuatro referencias en un mismo archivo: un beneficio ya comentado por el usuario, el bloque destacado de la sección de valor, su descripción con "planos arquitectónicos" y el paso 02 del proceso. Se eliminaron las cuatro; el bloque destacado se rellenó promoviendo "Asesoría Experta" para no dejar un hueco en el layout asimétrico, y se sacó el import `Ruler` que quedó sin uso.

**Por qué:** Una claim de producto rara vez vive en un solo sitio: se repite en la hero, en la grilla de beneficios y en el paso del proceso. Borrar solo la ocurrencia visible deja contradicciones internas y, si el bloque comentado queda, el texto vuelve a aparecer en la próxima edición.

**Regla nueva:**
- Al quitar una claim, buscar con grep todas sus formas (incluido JSX comentado y sinónimos) antes de editar.
- Si la claim sostenía un bloque destacado, promover el siguiente ítem en vez de dejar un hueco visual.
- Respetar las ediciones sin commitear del usuario: incorporarlas al cambio en curso, no revertirlas.

## 2026-11-30 · fix-major-anti-slop · lección

**Qué pasó:** Se aplicaron los 10 fixes major del audit: fade-ups de scroll eliminados en todas las secciones (queda solo la entrada del hero), tiles de iconos y marquee de palabras sueltas reemplazados por listas tipográficas, `grayscale` quitado del video y las fotos del showroom, control visible de pausa agregado al video, copy genérico ("Santuario", "sueño", "líderes", "Soporte 24/7", "Calidad certificada") reemplazado por datos verificables, y tokens de color unificados en Tailwind (se borraron las variables CSS duplicadas: `--brutal-black` era `#0a0a0a` y en Tailwind `#050505`).

**Por qué:** Las claims de marketing se copian entre secciones y terminan contradiciendo la config real: el showroom decía "CABA" pero `CONTACT.address` es Banfield. Los colores declarados dos veces generan dos sistemas que divergen sin que nadie lo note. Y el autoplay sin control, además de ser un tell de UI generada, falla WCAG 2.2.2.

**Regla nueva:**
- Contrastar todo copy de marketing con `CONTACT` / `SHOWROOM` antes de escribirlo; no inventar certificaciones, liderazgo, horarios ni cobertura.
- Un solo origen de tokens: `tailwind.config.cjs`. No declarar variables CSS de color en `globals.css`.
- Todo media con autoplay lleva botón visible de pausa/play y respeta `prefers-reduced-motion`.
- Una sola animación de entrada (hero). El contenido below-the-fold no se anima al hacer scroll.

## 2026-11-30 · contenido-editable-y-design-md · lección

**Qué pasó:** Se cerraron los 6 minor del audit, el `grayscale` y los warnings de lint del catálogo/carrito, y se agregó contenido editable desde el admin: tabla `site_content` con RLS de solo lectura pública, API `GET/PATCH /api/admin/content` con allowlist de keys, pantalla `/admin/contenido`, cach con `unstable_cache` + fallback a constantes, e invalidación con `revalidateTag(tag, 'max')`. Además se creó `DESIGN.md` como fuente de verdad del sistema visual.

**Por qué:** Los textos de confianza en constantes obligaban a un deploy para cambiarlos; un cliente de Supabase con cookies no se puede cachear, así que la lectura pública usa un cliente anon sin sesión. En Next 16 `revalidateTag` exige un segundo argumento de perfil (`'max'`). La primer corrida de tests pareció colgarse por contención en frío; con timeout amplio pasan 45/45 en ~70s.

**Regla nueva:**
- Toda claim de marketing editable vive en `site_content`; RLS solo SELECT y writes por service_role desde el admin. Nunca exponer writes públicos.
- `revalidateTag(tag, 'max')` en Next 16 (firma de dos argumentos).
- Gates de este repo: tests ~70s y build ~3min en frío; usar timeouts amplios antes de concluir que algo se colgó.

## 2026-11-30 · fixes-flujos-criticos · lección

**Qué pasó:** Se arreglaron los tres flujos: slide del hero → `/showroom`, errores del form de proyectos visibles, validación de metros cuadrados, payload de `/gracias` con `orderId`/`price` reales y WhatsApp de seguimiento al número del negocio; se agregaron idempotencia, preferencia de MP antes de grabar la orden, `variant_id` en el carrito y fail-open del rate limit; y E2E de los tres flujos con API mockeada. Un test nuevo detectó que el preprocess de zod convertía `"grande"` en `undefined` y lo aceptaba como campo opcional.

**Por qué:** Normalizar antes de validar puede destruir la evidencia de que el input era inválido. El contrato entre `localStorage` y la página que lo lee se había roto silenciosamente (`orderId` vs `orderNumber`, `price` vs `unitPrice`), y el tercer argumento de `getWhatsAppUrlSafe` es el destinatario, no el remitente.

**Regla nueva:**
- En zod, validar formato primero y normalizar después: nunca convertir texto inválido en `undefined` dentro de `preprocess`.
- Contratos de `localStorage` compartidos: una sola interfaz tipada, no shapes duplicados por componente.
- `getWhatsAppUrlSafe(msg, fallback, phone?)`: el tercer arg es el destinatario; nunca pasar el teléfono del cliente.
- E2E de flujos críticos con la API mockeada; `npx playwright test --list` valida sintaxis sin levantar servidor.
