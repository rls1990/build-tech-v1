# Plan de implementación

El seguimiento detallado está en la [lista de tareas](tareas.md).

## Fases

1. **Definición**: resolver las decisiones abiertas, revisar contenido y canales, y acordar el alcance de la primera versión.
2. **Diseño**: desarrollar la dirección elegida de estudio digital cercano con detalles premium; preparar inicio en móvil y escritorio y definir el sistema visual y la estructura.
3. **Base técnica**: tipos, idiomas, validación de promotores, selección e integración de iconos Lucide y generador centralizado de enlaces; rutas estáticas para combinaciones válidas.
4. **Contenido y páginas**: adaptar datos heredados a Astro, construir componentes y páginas, revisar traducciones e integrar recursos seleccionados.
5. **Calidad**: comprobar compilación, enlaces, contexto de idioma y promotor, contacto, accesibilidad, respuesta móvil y SEO.
6. **Publicación**: configurar dominio y alojamiento, probar rutas directas y 404, y establecer el proceso de actualización y despliegue.

## Criterios de aceptación

- Cada combinación soportada de idioma y promotor genera las páginas acordadas.
- Al navegar o cambiar de idioma se conserva el promotor; al cambiar de idioma también se conserva la página equivalente.
- Todos los puntos de contacto muestran exclusivamente los canales válidos del promotor de la URL; no aparecen campos vacíos ni datos de otra persona.
- Una URL desconocida recibe una respuesta 404 en el alojamiento elegido y ofrece un enlace al inicio con el código del primer usuario; se prueba también la entrada directa a rutas válidas.
- Los textos y atributos de idioma corresponden a la URL; las traducciones y proyectos se revisan antes de publicar.
- La web funciona en móvil y escritorio, permite navegar con teclado y ofrece alternativas textuales pertinentes.
- La compilación de producción termina correctamente y no incluye credenciales ni información no destinada a publicación.

## Decisiones pendientes

- ¿Se mantienen los cuatro idiomas y cuál es el principal?
- Definir la política de códigos y barras finales; los segmentos de página acordados son iguales en ambos idiomas.
- ¿Cómo se comportan las demás URLs incompletas y cómo se asignan y administran los códigos? El primer usuario será el predeterminado y su código se usará en las URL de entrada general.
- ¿Qué identidad concreta, referencias visuales, servicios y proyectos se quieren mostrar dentro de la dirección elegida?
- ¿Qué canales de contacto se autorizan y quién revisa sus datos y traducciones?
- ¿Qué opciones, precios y reglas tendrá la calculadora? ¿Se necesita formulario externo o medición de conversiones?
- ¿Qué dominio y alojamiento se usarán, y qué política SEO se aplicará a las variantes por promotor?
