# Lista de tareas

Seguimiento de la primera versión. Las casillas marcadas representan trabajo ya realizado; las demás están pendientes. El orden refleja dependencias, aunque algunas tareas pueden avanzar en paralelo.

## 1. Definición

- [x] Elegir la dirección visual: estudio digital cercano con detalles premium.
- [x] Elegir una estructura de múltiples páginas: Inicio, Servicios, Proyectos y Contacto.
- [x] Elegir nombre comercial: Lab BuildTech.
- [x] Definir público prioritario: pequeños y medianos negocios, sin excluir otras empresas.
- [ ] Definir la propuesta de valor y verificar disponibilidad del nombre y dominio.
- [x] Elegir español e inglés como idiomas iniciales.
- [x] Elegir español como idioma principal.
- [x] Definir la raíz: español y redirección a la URL con el código del primer usuario.
- [x] Establecer el primer contacto de `src/data/users-code.ts` como contacto general.
- [x] Definir `/es/` y `/en/`: dirigir a la URL del idioma con el código del primer usuario.
- [ ] Validar el primer usuario y definir el comportamiento de otras URLs incompletas.
- [x] Usar `services`, `projects`, `contact` y `calculator` como segmentos en ambos idiomas.
- [ ] Establecer la política de códigos y barras finales.
- [x] Registrar la oferta inicial: sitios y landing pages, tiendas y catálogos, aplicaciones de gestión, alojamiento y soporte.
- [x] Definir el enfoque comercial de alojamiento, soporte y nuevas funcionalidades.
- [ ] Concretar las condiciones y garantía en cada propuesta comercial.
- [ ] Decidir cómo presentar diseño, SEO y gestión de contenidos.
- [x] Confirmar con el propietario que los proyectos registrados son reales.
- [ ] Revisar qué proyectos, imágenes y canales se pueden publicar y comprobar sus enlaces y descripciones.
- [x] Incorporar una calculadora orientativa al alcance previsto.
- [x] Elegir dólares estadounidenses (USD) como moneda de la calculadora.
- [x] Definir los tipos de proyecto de la calculadora.
- [x] Planificar el recorrido sencillo de cuatro pasos, la internacionalización, las reglas y los casos sin tarifa.
- [x] Definir el alcance inicial de la landing page, la web corporativa y el catálogo digital básicos.
- [x] Registrar la arquitectura propuesta de tienda: API, administración y web de cliente.
- [ ] Aprobar precios orientativos de la tienda y concretar SEO y publicación inicial.
- [ ] Definir mercados, opciones, precios, reglas y límites de la calculadora.
- [ ] Decidir si se necesita formulario externo o analítica.

## 2. Diseño y contenido

- [x] Revisar el logo existente y documentar su uso provisional.
- [ ] Reunir referencias visuales y confirmar logotipo e imágenes aprovechables.
- [x] Documentar una propuesta inicial de paleta y estructura para Inicio.
- [ ] Validar y concretar paleta, tipografías, espaciado, botones y estados interactivos.
- [ ] Diseñar la página de Inicio para móvil y escritorio.
- [ ] Definir la estructura visual de Servicios, Proyectos y Contacto.
- [ ] Redactar textos claros para servicios, proceso, proyectos y llamadas a la acción.
- [ ] Revisar y completar traducciones para todos los idiomas confirmados.
- [ ] Revisar los datos y enlaces de proyectos y promotores antes de publicar.

## 3. Base técnica

- [x] Configurar Tailwind CSS con el plugin de Vite y cargar la hoja global.
- [x] Crear un layout base compartido con título e idioma configurables.
- [x] Instalar Lucide React y adaptar las importaciones heredadas de iconos.
- [x] Sustituir las importaciones de imágenes de Next.js por rutas públicas de Astro.
- [ ] Definir tipos y lista de idiomas soportados.
- [ ] Validar códigos únicos y canales de contacto; revisar el campo `key` y su exposición antes de publicar.
- [x] Crear utilidades para generar enlaces que conserven idioma y código.
- [x] Elegir generación estática de rutas y React para la interactividad necesaria.
- [x] Generar rutas estáticas para cada combinación válida de idioma y promotor.
- [x] Definir página 404 para códigos desconocidos, con enlace al inicio del usuario predeterminado.
- [x] Implementar las redirecciones de entrada y la página 404 con su enlace al inicio.
- [ ] Verificar redirecciones, rutas directas y respuesta 404 en el alojamiento definitivo.

## 4. Páginas y componentes

- [x] Crear cabecera, navegación, selector de idioma y pie compartidos.
- [x] Construir Inicio con servicios y proyectos destacados.
- [x] Construir la página de Servicios.
- [ ] Revisar y verificar el contenido y los enlaces de la página de Proyectos implementada.
- [x] Construir la página de Contacto con los canales disponibles del promotor.
- [ ] Aprobar y configurar tarifas; ya están implementados el cuestionario, el cálculo opcional y la consulta al promotor.
- [ ] Conectar todas las llamadas a la acción con el contexto correcto.
- [ ] Incorporar imágenes optimizadas y textos alternativos pertinentes.

## 5. Comprobación

- [ ] Comprobar la compilación de producción y las rutas generadas.
- [ ] Probar navegación y cambio de idioma conservando código y página equivalente.
- [ ] Probar todos los contactos, campos opcionales y combinaciones de idioma y promotor.
- [ ] Probar cálculos, opciones incompatibles, desglose y contacto desde la calculadora.
- [ ] Verificar rutas directas, códigos desconocidos y página 404 en el alojamiento.
- [ ] Revisar diseño en móvil y escritorio, teclado, contraste y movimiento reducido.
- [ ] Revisar títulos, descripciones, idioma, canónicas y enlaces alternativos según la estrategia SEO acordada.
- [ ] Comprobar que la salida pública no incluya credenciales ni datos no autorizados.

## 6. Publicación

- [ ] Elegir dominio y alojamiento estático; configurar `site` y la ruta base si corresponde.
- [ ] Definir SEO para las variantes por promotor y configurar el mapa del sitio si procede.
- [ ] Desplegar y verificar la versión publicada, incluidos contactos, rutas directas y 404.
- [ ] Documentar cómo actualizar contenido y promotores, compilar y volver a publicar.
