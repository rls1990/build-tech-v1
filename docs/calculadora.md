# Calculadora de proyectos

## Objetivo

Crear una página interactiva que permita al visitante describir de forma sencilla su proyecto y obtener una estimación orientativa. Después podrá contactar al promotor asociado a su enlace para solicitar una propuesta ajustada a sus necesidades.

## Estado actual

`src/data/calculator.ts` contiene únicamente textos de cabecera en cuatro idiomas y una referencia a una imagen. No contiene opciones, precios, moneda, fórmula ni lógica de cálculo. Su exportación se llama `calcularor_data` y contiene traducciones que necesitan revisión; se adaptará cuando se construya la funcionalidad. En `navbar-items.ts` hay una entrada de calculadora comentada, no una página implementada.

## Tipos de proyecto

- **Landing page:** página enfocada en presentar y promocionar una oferta concreta.
- **Web corporativa:** sitio que presenta la empresa, sus servicios y formas de contacto.
- **Catálogo digital:** presentación de productos o servicios para consulta.
- **Comercio electrónico:** tienda para vender productos o servicios en línea.
- **Aplicación web a medida:** herramienta adaptada a procesos específicos, como gestión interna o económica, tareas del personal y plataformas privadas para clientes. Su alcance se definirá con cada cliente.

Estos tipos describen proyectos para clientes; la web de Lab BuildTech sigue siendo estática. Para aplicaciones a medida se propone solicitar una consulta personalizada, ya que la complejidad puede variar considerablemente.

## Experiencia inicial: cuatro pasos

### 1. Tipo de proyecto

El visitante elige entre landing page, web corporativa, catálogo digital, tienda en línea y aplicación web a medida. Para una aplicación a medida, se ofrece una consulta personalizada por la variabilidad de su alcance.

### 2. Contenido y diseño

Según el tipo de proyecto, preguntar por la cantidad aproximada de páginas o secciones, la adaptación de una plantilla o diseño personalizado, y la gestión de textos, imágenes o productos. Para la **internacionalización del proyecto del cliente**, preguntar si necesita uno o varios idiomas, cuántos y si aportará las traducciones o necesita contratarlas. Esto es independiente del idioma de la web de Lab BuildTech.

### 3. Funcionalidades y servicios

Mostrar opciones pertinentes: formulario de contacto, reservas y citas, área privada y, para tiendas, pagos en línea, envíos y cantidad aproximada de productos. Presentar alojamiento y soporte por separado del desarrollo. Las opciones, compatibilidades y costes concretos aún deben definirse.

### 4. Resultado y contacto

Mostrar un resumen de selecciones y una estimación orientativa en USD, separando desarrollo inicial de posibles costes recurrentes. Aclarar que el presupuesto final depende de la revisión del proyecto y especificar qué incluye y qué no cuando las reglas estén definidas. Para proyectos que no puedan estimarse con opciones simples, ofrecer consulta personalizada en lugar de inventar un precio.

El contacto debe dirigirse al promotor asociado a la URL. Si se incluye el resumen en un mensaje, codificarlo correctamente y permitir que el visitante lo revise antes de enviarlo.

## Implementación propuesta

- Añadir una página bajo `/{idioma}/{codigo}/calculator/` si se mantienen los segmentos en inglés; conservar idioma y código en navegación, cambio de idioma y contacto.
- La web puede seguir siendo estática: un componente React hidratado solo para la calculadora gestionará las selecciones y el cálculo en el navegador. Los datos de precios publicados serán visibles y su modificación requerirá una nueva compilación y despliegue.
- Separar textos traducibles, configuración de opciones y reglas de cálculo; validar opciones y datos, y probar combinaciones y exclusiones relevantes. Evitar depender de un servicio de pago o servidor para realizar la estimación.
- Diseñar para teclado y móvil, con etiquetas claras y resultados anunciados de forma accesible. Mantener una vía de contacto disponible si JavaScript está desactivado.

## Landing page básica

El punto de partida acordado incluye una página de hasta cinco secciones (presentación, beneficios o servicios, información adicional, preguntas frecuentes y contacto), diseño adaptable a móvil y escritorio, un idioma, textos e imágenes proporcionados por el cliente, botones de contacto y enlaces a redes sociales, configuración SEO básica y publicación inicial.

Se contemplan como extras idiomas adicionales, secciones adicionales, formulario, reservas, gestión de contenidos y diseño personalizado. El alojamiento recurrente y el soporte se presentan por separado cuando corresponda. El precio base, los importes de los extras y el alcance concreto del SEO y la publicación inicial están pendientes de definir.

## Moneda

Las estimaciones se mostrarán en **dólares estadounidenses (USD)**. Los mercados, impuestos y posibles conversiones quedan pendientes de definir.

## Pendiente de definir

- Mercados, impuestos y política de cambio de divisa si corresponde.
- Tipos de proyecto, opciones, incompatibilidades, precios base, incrementos y reglas de cálculo.
- Si se mostrará un importe o rango y cómo se expresará la incertidumbre.
- Qué servicios de alojamiento, mantenimiento y terceros son recurrentes, cuáles se incluyen y cuáles requieren consulta.
- Si el resumen de opciones se incluirá en el enlace de contacto, y qué canales lo admitirán.
- Revisión de traducciones y ubicación de la calculadora en la navegación.

No se asignarán importes ni se prometerán funcionalidades hasta acordarlos.
