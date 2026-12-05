# Calculadora de proyectos

## Objetivo

Crear una página interactiva que permita al visitante describir de forma sencilla su proyecto y obtener una estimación orientativa. Después podrá contactar al promotor asociado a su enlace para solicitar una propuesta ajustada a sus necesidades.

## Estado actual

`src/data/calculator.ts` contiene textos, tipos de proyecto y una configuración opcional de precios en USD. El cuestionario calcula un importe orientativo solo si existe una tarifa base y todas las opciones seleccionadas tienen un precio definido. La configuración inicial está vacía: hasta que se añadan tarifas aprobadas, se ofrece una consulta personalizada. También existe una vía de contacto sin JavaScript.

## Tipos de proyecto

- **Landing page:** página enfocada en presentar y promocionar una oferta concreta.
- **Web corporativa:** sitio que presenta la empresa, sus servicios y formas de contacto.
- **Catálogo digital:** presentación de productos o servicios para consulta.
- **Comercio electrónico:** tienda para vender productos o servicios en línea.
- **Aplicación web a medida:** herramienta adaptada a procesos específicos, como gestión interna o económica, tareas del personal y plataformas privadas para clientes. Su alcance se definirá con cada cliente.

Estos tipos describen proyectos para clientes; la web de Lab BuildTech sigue siendo estática. Para aplicaciones a medida se propone solicitar una consulta personalizada, ya que la complejidad puede variar considerablemente.

## Experiencia inicial: pasos breves

El recorrido implementado divide el tipo, tamaño, idiomas, actualización de contenido, funcionalidades, alojamiento y resultado en pasos breves; cada cambio vuelve al inicio del formulario. La aplicación a medida pasa directamente al resultado. Mostrar una pregunta breve por bloque, con ejemplos y la opción «No lo sé todavía» donde corresponda. El visitante puede volver atrás sin perder sus respuestas. No se le piden datos personales para obtener la estimación.

### 1. ¿Qué necesitas?

Elegir una de las cinco categorías anteriores, cada una con una breve descripción. Si elige una aplicación a medida, mostrar una consulta personalizada en lugar de solicitar detalles técnicos o inventar un importe; puede pasar directamente al contacto.

### 2. Cuéntanos el tamaño de tu proyecto

- Para landing y web corporativa: ¿cuántas secciones o páginas aproximadamente? Mostrar el alcance básico acordado y una opción «Necesito más».
- Para catálogo y tienda: ¿cuántos productos aproximadamente? Opciones: hasta 20, más de 20 o no lo sé. El catálogo básico incluye hasta 20.
- ¿En cuántos idiomas quieres mostrarlo? Un idioma, dos, tres o más, o no lo sé. Para varios idiomas, preguntar si el cliente aporta los textos traducidos, necesita ayuda o aún no sabe. No prometer un servicio de traducción ni un precio hasta confirmarlos.
- ¿Quién actualizará el contenido? Lab BuildTech, el propio cliente o no lo sé. Explicar con palabras sencillas que la segunda opción requiere una forma de administrar el contenido.

El idioma del proyecto del cliente es independiente del idioma de la web de Lab BuildTech. Los detalles de diseño se acuerdan en la propuesta; no obligar al cliente a elegir una tecnología o plantilla.

### 3. ¿Qué necesitas que haga?

Presentar casillas opcionales y solo las aplicables: recibir consultas mediante formulario, permitir reservas o citas y, para tiendas, aceptar pagos en línea o gestionar entregas. Ofrecer «No estoy seguro» como opción independiente, no combinable con selecciones concretas. Las opciones expresan necesidades, no implican que todos los costes de terceros estén incluidos.

Preguntar también si desea ayuda con alojamiento y soporte: sí, no o no lo sé. Su coste se trata por separado y no impide obtener una estimación del desarrollo.

### 4. Tu estimación

Mostrar el tipo de proyecto, las respuestas y un **rango orientativo en USD** cuando exista una tarifa configurada y las respuestas permitan calcularla. Identificar desarrollo inicial por separado de alojamiento, soporte, comisiones y otros costes recurrentes; si no están definidos, indicar «por consultar», sin mostrar cero. Explicar que el importe final depende de revisar el proyecto.

Si faltan precios, hay respuestas que no permiten calcular una opción o el proyecto es a medida, mostrar «Necesitamos conocer un poco más tu proyecto» y ofrecer contacto; nunca inventar importes. Permitir editar respuestas o empezar de nuevo.

El contacto debe dirigirse al promotor asociado a la URL. Propuesta: permitir copiar un resumen y ofrecer un mensaje editable en los canales que lo admitan; si un canal no admite mensajes prellenados, ofrecer el contacto y la copia por separado. El visitante decide si lo envía.

## Reglas de estimación propuestas

- Mantener una configuración interna en USD con rango base por tipo y ajustes por opciones, cada uno con mínimo y máximo. Usar valores aprobados por la empresa; no hay importes definidos todavía.
- Calcular mínimo y máximo sumando el rango base y los ajustes aplicables; las opciones incluidas en el alcance base no se suman otra vez. Una selección solo se contabiliza una vez.
- Al cambiar el tipo, descartar opciones incompatibles y recalcular. El paso de resultado no puede mostrar una cifra para respuestas sin tarifa, indefinidas que afecten al cálculo o configuraciones incompletas: se ofrece consulta personalizada.
- Alojamiento y soporte no se suman al desarrollo inicial. Mostrar sus importes recurrentes solo si están configurados y se ha elegido solicitarlos; de lo contrario, indicar que están por consultar. Comisiones e impuestos se identifican según la política comercial acordada.
- La traducción contratada requiere confirmar que se ofrece y establecer su precio; hasta entonces, solicitar consulta cuando afecte al resultado. Las cantidades superiores a los límites o necesidades sin tarifa siguen el mismo criterio.

## Comprobaciones de aceptación

- Se puede completar el recorrido desde móvil y teclado; las preguntas y el resultado tienen etiquetas claras y los cambios de resultado se anuncian de forma accesible.
- Cada tipo muestra solo preguntas pertinentes; volver atrás conserva respuestas compatibles y cambiar de tipo elimina las que ya no aplican.
- Los casos con tarifas aprobadas muestran correctamente el rango y separan costes iniciales y recurrentes. Los casos sin tarifa o con respuestas inciertas ofrecen consulta sin importes inventados.
- Las selecciones y los textos aparecen en el idioma activo; cambiar de idioma conserva el código y, cuando sea posible, las respuestas compatibles.
- El contacto corresponde al promotor, no se envía ningún mensaje automáticamente y existe una vía de contacto sin JavaScript.
- Probar límites, opciones incluidas, combinaciones, reinicio, canales sin mensaje prellenado y ausencia de tarifas. Verificar que las tarifas visibles sean las aprobadas.

## Implementación propuesta

- Añadir una página bajo `/{idioma}/{codigo}/calculator/`; conservar idioma y código en navegación, cambio de idioma y contacto.
- La web puede seguir siendo estática: un componente React hidratado solo para la calculadora gestionará las selecciones y el cálculo en el navegador. Los datos de precios publicados serán visibles y su modificación requerirá una nueva compilación y despliegue.
- Separar textos traducibles, configuración de opciones y reglas de cálculo; validar opciones y datos, y probar combinaciones y exclusiones relevantes. Evitar depender de un servicio de pago o servidor para realizar la estimación.
- Diseñar para teclado y móvil, con etiquetas claras y resultados anunciados de forma accesible. Mantener una vía de contacto disponible si JavaScript está desactivado.

## Landing page básica

El punto de partida acordado incluye una página de hasta cinco secciones (presentación, beneficios o servicios, información adicional, preguntas frecuentes y contacto), diseño adaptable a móvil y escritorio, un idioma, textos e imágenes proporcionados por el cliente, botones de contacto y enlaces a redes sociales, configuración SEO básica y publicación inicial.

Se contemplan como extras idiomas adicionales, secciones adicionales, formulario, reservas, gestión de contenidos y diseño personalizado. El alojamiento recurrente y el soporte se presentan por separado cuando corresponda. El precio base, los importes de los extras y el alcance concreto del SEO y la publicación inicial están pendientes de definir.

## Web corporativa básica

Incluye hasta cinco páginas (por ejemplo, Inicio, Nosotros, Servicios, Proyectos y Contacto), diseño adaptable a móvil y escritorio, un idioma, textos e imágenes proporcionados por el cliente, botones de contacto y enlaces a redes sociales, SEO básico y publicación inicial.

Se contemplan como extras páginas e idiomas adicionales, formulario, reservas, gestión de contenidos y diseño personalizado. El alojamiento y soporte se presupuestan por separado cuando corresponda. Quedan pendientes el precio base, los importes de extras y el alcance concreto del SEO y la publicación inicial.

## Catálogo digital básico

Incluye páginas de Inicio, Catálogo y Contacto; hasta 20 productos o servicios con imágenes, descripciones y precios proporcionados por el cliente; diseño adaptable a móvil y escritorio; un idioma; botón de consulta por producto; SEO básico y publicación inicial. Está orientado a mostrar productos y recibir consultas; los pagos en línea corresponden a la tienda.

Se contemplan como extras más productos, categorías y filtros avanzados, idiomas adicionales y un panel para actualizar el catálogo. El precio base, los extras, el alojamiento y el soporte quedan sujetos a definición y presupuesto.

## Tienda en línea

La tienda contempla una web para clientes, una web de administración y una API. Estos detalles sirven para orientar el trabajo de Lab BuildTech; el cliente no necesita conocer la arquitectura para utilizar la calculadora.

La calculadora solicitará únicamente información general relevante para orientar la estimación, como el tamaño aproximado del catálogo y las necesidades principales de pago y entrega. Los detalles funcionales y técnicos se acordarán al preparar el presupuesto personalizado. El precio inicial, las opciones y su forma de cálculo quedan pendientes; la estimación no será un precio cerrado.

Los costes de alojamiento, servicios de terceros y posibles comisiones se presentarán por separado cuando correspondan. La web promocional de Lab BuildTech sigue siendo estática.

## Moneda

Las estimaciones se mostrarán en **dólares estadounidenses (USD)**. Los mercados, impuestos y posibles conversiones quedan pendientes de definir.

## Pendiente de definir

- Mercados, impuestos y política de cambio de divisa si corresponde.
- Aprobar precios base, rangos de ajustes, límites y opciones que requieran consulta.
- Confirmar los textos finales de estimación, exclusiones, impuestos y condiciones.
- Qué servicios de alojamiento, mantenimiento y terceros son recurrentes, cuáles se incluyen y cuáles requieren consulta.
- Confirmar qué canales admiten un mensaje editable prellenado y cómo se copiará el resumen.
- Revisión de traducciones y ubicación de la calculadora en la navegación.

No se asignarán importes ni se prometerán funcionalidades hasta acordarlos.

## Configuración de precios

Editar `calculatorPricing` en `src/data/calculator.ts`. Cada proyecto admite un importe fijo, por ejemplo `base: 300`, o un rango, por ejemplo `base: { min: 300, max: 500 }`. Los importes son en USD; estos valores son solo ejemplos y no están activados.

```ts
export const calculatorPricing: Partial<Record<PricedProject, ProjectPricing>> = {
  landing: {
    base: { min: 300, max: 500 },
    largerSize: 100,
    twoLanguages: 80,
    selfManagedContent: { min: 100, max: 150 },
    features: { form: 0, appointments: 120 },
  },
};
```

- Las claves de proyecto son `landing`, `corporate`, `catalog` y `ecommerce`. Las aplicaciones a medida siempre requieren consulta.
- La tarifa base incluye el tamaño básico, un idioma y actualizaciones por Lab BuildTech. Los suplementos son `largerSize`, `twoLanguages`, `threeOrMoreLanguages` y `selfManagedContent`. Configura `threeOrMoreLanguages` solo si la tarifa cubre la opción completa de tres o más idiomas, y `largerSize` si cubre la opción completa de mayor tamaño.
- Las funciones son `form`, `appointments`, `onlinePayments` y `delivery`; las dos últimas solo se ofrecen para tiendas. Indicar `0` explícitamente significa que la función está incluida; dejarla sin definir obliga a consultar.
- Para varios idiomas se calcula solo cuando el cliente aporta las traducciones. Las respuestas «no lo sé», necesidades sin precio, importes inválidos o combinaciones incompletas producen una consulta personalizada.
- Los rangos mínimos y máximos se suman por separado. Alojamiento, soporte y costes de terceros se mantienen fuera del cálculo y figuran por consultar. Los precios son visibles públicamente y se actualizan al compilar y publicar de nuevo.
