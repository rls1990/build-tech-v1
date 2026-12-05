# Arquitectura y datos

## Rutas propuestas

Usar la forma `/{idioma}/{codigo}/` y conservar ambos segmentos en todos los enlaces internos. Ejemplo ficticio:

- `/es/DEMO1234/`: inicio.
- `/es/DEMO1234/services/`: servicios.
- `/es/DEMO1234/projects/`: proyectos.
- `/es/DEMO1234/contact/`: contacto.
- `/es/DEMO1234/calculator/`: calculadora.

Al cambiar de idioma se conserva el código y la página equivalente. Los segmentos `services`, `projects`, `contact` y `calculator` se usan sin traducir en ambos idiomas; los textos de navegación y el contenido sí se traducen. Centralizar la construcción de enlaces para evitar perder el contexto.

En una compilación estática, `getStaticPaths()` debe enumerar las combinaciones válidas de idiomas y códigos para cada ruta dinámica. Añadir, editar o retirar un promotor requiere una nueva compilación y despliegue. La cantidad de páginas crece con idiomas × promotores × páginas. Un código desconocido o idioma no soportado conduce a la página 404 del alojamiento. Esta página ofrecerá un enlace al inicio con idioma español y el código del primer usuario; no sustituirá automáticamente un código desconocido por otro. Verificar su configuración y respuesta HTTP en el despliegue. No puede resolverse un código arbitrario nuevo en tiempo de solicitud sin incorporar ejecución dinámica o lógica adicional en el cliente.

**Usuario predeterminado:** el primer registro de `src/data/users-code.ts` proporciona el código y el contacto general. La raíz `/` llevará a `/es/{codigo-predeterminado}/`; `/es/` y `/en/` llevarán a la ruta correspondiente con ese mismo código y conservarán el idioma. La URL final debe mostrar el código. Los enlaces con otro código válido conservarán ese código y mostrarán los datos de su usuario durante la navegación y el cambio de idioma. Si falta el primer registro, su código o canales válidos, se deberá detectar en la compilación; no seleccionar otro usuario silenciosamente.

**Pendiente:** política de mayúsculas de códigos, barras finales, dominio de producción y comportamiento de otras rutas incompletas.

## Generación estática e interactividad

Astro generará durante la compilación las páginas de los idiomas y códigos conocidos con `getStaticPaths()`, incluyendo los datos públicos correspondientes. Las entradas `/`, `/es/` y `/en/` dirigirán al código predeterminado mediante redirecciones compatibles con el alojamiento estático elegido; verificar que la URL final sea correcta y que funcionen sin JavaScript. La técnica concreta de redirección depende del alojamiento y se definirá al implementarla. No es necesario un servidor Astro para resolver las rutas.

Astro se encargará del contenido y los enlaces. React, ya instalado, se usará para interacciones que lo requieran, como la calculadora, sin cambiar la generación estática del sitio. Las páginas y los contactos deben funcionar sin JavaScript; la calculadora podrá ofrecer contacto alternativo si está desactivado. Al agregar, quitar o editar promotores o canales será necesario compilar y desplegar nuevamente. La generación de cada combinación incrementa el número de páginas; revisar la escala si aumenta mucho la lista.

El alojamiento debe servir las rutas generadas al acceder directamente o recargar y devolver la página 404 para rutas no generadas. Probar estas condiciones en el proveedor elegido. No publicar campos privados como `key` en el HTML ni en paquetes del navegador; un código de URL es público y no constituye autenticación.

## Modelo de promotor

`src/data/users-code.ts` contiene una lista con `username`, `email`, `code`, `phone`, `facebook`, `watsapp` y `key` opcionales según el caso. Propuesta: definir un tipo explícito con código único, nombre visible y canales opcionales; corregir el nombre `watsapp` mediante una migración coordinada de sus referencias. Validar códigos duplicados, canales vacíos y enlaces antes de generar páginas. Mostrar solo canales válidos y disponibles y utilizar enlaces adecuados (`mailto:`, `tel:` y URL de mensajería/red social). Revisar el formato de WhatsApp existente.

El código identifica al promotor para seleccionar datos públicos; no es autenticación ni secreto. Los datos incorporados al HTML o al contenido distribuido pueden ser públicos. Revisar el campo `key` y eliminarlo de la salida pública; si representa una credencial, debe tratarse como expuesta y sustituirse. Confirmar consentimiento y exactitud de los datos de contacto antes de publicar. No copiar datos personales en esta documentación.

## Idiomas y contenido

Los idiomas iniciales serán español (`es`) e inglés (`en`). Los datos heredados también incluyen portugués (`pt`) y neerlandés (`nl`), que se conservan para una posible ampliación y no se generarán como idiomas activos hasta que se decida incorporarlos. El español es el idioma principal. Separar textos comunes, contenido de páginas y datos de promotores; tipar los idiomas admitidos y comprobar que las claves requeridas existan en todos ellos. Revisar traducciones humanas: algunos textos heredados presentan errores o mezclas de idiomas. Los enlaces, metadatos y atributos `lang` deben reflejar el idioma activo.

Los archivos TypeScript existentes son suficientes como punto de partida; evaluar colecciones de contenido solo si facilitan la edición y validación. Evitar instalar dependencias hasta decidir su necesidad.

## Inventario y adaptación

- `home.ts`, `services.ts`, `navbar-items.ts`: contienen textos de inicio, servicios y navegación en español e inglés; los iconos y la presentación se decidirán al construir las vistas.
- `projects.ts`: usa rutas a las imágenes de `public/projects`, compatibles con Astro. Revisar enlaces y datos reales de proyectos.
- `contacts.ts` y `calculator.ts`: contienen textos en español e inglés; la calculadora admite precios opcionales en USD y solicita consulta cuando faltan tarifas.
- `users-code.ts`: datos de promotores y canales; validar campos y privacidad antes de utilizarlos.
- `public/`: imágenes de inicio, servicios, proyectos, contacto, calculadora y marca. Su presencia no implica que deban conservarse en el nuevo diseño.
- El proyecto tiene Astro, React y Tailwind configurados. Preferir componentes Astro y añadir interactividad de React cuando sea necesaria.

## SEO y despliegue

Definir títulos y descripciones por página e idioma, URLs canónicas, `hreflang`, mapa del sitio y política de indexación de URLs repetidas por promotor. La elección de canónica debe preservar las necesidades de atribución y evitar duplicación innecesaria; decidirla junto con la estrategia comercial. Comprobar que el alojamiento sirva las rutas generadas, la página 404 y los recursos correctamente. El dominio, la configuración `site` y cualquier ruta base están pendientes.

## Referencias

- [Rutas de Astro](https://docs.astro.build/en/guides/routing/)
- [Internacionalización en Astro](https://docs.astro.build/en/guides/internationalization/)
- [Colecciones de contenido](https://docs.astro.build/en/guides/content-collections/)

## Iconos: decisión propuesta

Usar **Lucide** para los iconos generales, por su estilo coherente y sus importaciones individuales. El proyecto ya tiene instalado `lucide-react` para componentes React; admite TypeScript y clases de Tailwind. Para componentes Astro estáticos, evaluar `@lucide/astro` en su lugar o adicionalmente según dónde se rendericen los iconos. React ya está integrado, pero no es necesario hidratar componentes solo para mostrar iconos estáticos.

Lucide permite eliminar del paquete los iconos no utilizados mediante *tree shaking*. Esto no demuestra que el sitio final vaya a pesar menos que con `react-icons`: depende de los iconos, las importaciones y de si se envía JavaScript al navegador. Medir la compilación si el peso es un criterio decisivo.

Las importaciones y tipos de los tres archivos se migraron a Lucide. Los equivalentes visuales podrán revisarse durante el diseño. Para el servicio de Strapi se usa provisionalmente un icono genérico de base de datos; si se desea su logotipo, habrá que obtener un SVG de marca autorizado. Usar texto accesible en controles y marcar como decorativos los iconos redundantes.

Fuentes: [Lucide para React](https://github.com/lucide-icons/lucide/blob/main/docs/guide/react/index.md), [tamaños y Tailwind](https://lucide.dev/guide/react/basics/sizing), [paquetes de Lucide](https://lucide.dev/packages).
