# Calculadora de proyectos

## Objetivo

Crear una página interactiva que permita al visitante describir de forma sencilla su proyecto y obtener una estimación orientativa. Después podrá contactar al promotor asociado a su enlace para solicitar una propuesta ajustada a sus necesidades.

## Estado actual

`src/data/calculator.ts` contiene únicamente textos de cabecera en cuatro idiomas y una referencia a una imagen. No contiene opciones, precios, moneda, fórmula ni lógica de cálculo. Su exportación se llama `calcularor_data` y contiene traducciones que necesitan revisión; se adaptará cuando se construya la funcionalidad. En `navbar-items.ts` hay una entrada de calculadora comentada, no una página implementada.

## Experiencia propuesta

1. Elegir un tipo de proyecto: landing page, sitio web, catálogo, tienda en línea o aplicación de gestión. Las opciones definitivas se confirmarán según la oferta.
2. Indicar las características pertinentes para ese tipo de proyecto, como cantidad de páginas, idiomas, gestión de contenidos o funcionalidades adicionales. Evitar presentar opciones incompatibles.
3. Mostrar un desglose y una estimación orientativa con moneda y alcance claros; separar costes iniciales y recurrentes cuando se hayan definido.
4. Ofrecer contacto con el promotor correspondiente. Si se acuerda incluir un resumen de la selección en el mensaje, construirlo con codificación apropiada y permitir que el visitante lo revise antes de enviarlo.

Para aplicaciones de gestión u otros proyectos cuyo alcance no pueda estimarse con opciones simples, ofrecer una consulta personalizada en lugar de inventar un precio. La estimación no es un presupuesto final; especificar qué incluye y qué no incluye una vez definidas las reglas.

## Implementación propuesta

- Añadir una página bajo `/{idioma}/{codigo}/calculator/` si se mantienen los segmentos en inglés; conservar idioma y código en navegación, cambio de idioma y contacto.
- La web puede seguir siendo estática: un componente React hidratado solo para la calculadora gestionará las selecciones y el cálculo en el navegador. Los datos de precios publicados serán visibles y su modificación requerirá una nueva compilación y despliegue.
- Separar textos traducibles, configuración de opciones y reglas de cálculo; validar opciones y datos, y probar combinaciones y exclusiones relevantes. Evitar depender de un servicio de pago o servidor para realizar la estimación.
- Diseñar para teclado y móvil, con etiquetas claras y resultados anunciados de forma accesible. Mantener una vía de contacto disponible si JavaScript está desactivado.

## Pendiente de definir

- Moneda, mercados, impuestos y política de cambio de divisa si corresponde.
- Tipos de proyecto, opciones, incompatibilidades, precios base, incrementos y reglas de cálculo.
- Si se mostrará un importe o rango y cómo se expresará la incertidumbre.
- Qué servicios de alojamiento, mantenimiento y terceros son recurrentes, cuáles se incluyen y cuáles requieren consulta.
- Si el resumen de opciones se incluirá en el enlace de contacto, y qué canales lo admitirán.
- Revisión de traducciones y ubicación de la calculadora en la navegación.

No se asignarán importes ni se prometerán funcionalidades hasta acordarlos.
