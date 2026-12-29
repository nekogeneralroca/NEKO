# NEKO · Guía para continuar el proyecto

NEKO es una marca argentina de comida natural congelada y envasada al vacío para gatos. Es **alimento complementario**. La prioridad de la web es que quien entra vea el producto, elija una presentación y haga su pedido por WhatsApp. La educación y la calculadora quedan como ayuda opcional.

## Administración del catálogo

Leé ADMIN.md para configurar GitHub o usar el panel local. La copia portátil es una instantánea. La tienda que se actualiza con los cambios de GitHub es index.html.

## Cómo abrirlo y trasladarlo

- Para trabajar en otra computadora, transferí el ZIP completo. Extraelo y abrí index.html en un navegador. Funciona sin instalar herramientas. Si el chat admite archivos, adjuntá el ZIP al chat nuevo. Una ruta local del equipo original no le da acceso.
- Para mostrarlo sin extraer carpetas, abrí NEKO-portatil.html en un navegador. Es una copia autónoma de esta versión, con imágenes, CSS, fuentes y JavaScript integrados. No se actualiza sola. Editá los originales y regenerá la copia al entregar cambios.
- Para actualizar GitHub Pages, extraé el ZIP y subí los archivos a la raíz del repositorio, incluidas las carpetas assets y admin y el archivo NEKO-admin.html. Conservá una copia de catalogo.js si cambiaste precios después de la entrega.
- La página funciona sin conexión para navegar localmente. Abrir un chat real requiere conexión y el número configurado.

## Archivos

| Ubicación | Contenido |
| --- | --- |
| index.html | Estructura de portada, catálogo, desplegables, diálogos y pie |
| styles.css | Composición adaptable, colores, tipografías, sellos y animaciones |
| app.js | Fichas, huellas de gato en SVG, cantidades, pedidos, portada y calculadora |
| config.js | Datos editables de la marca, imágenes y pautas |
| catalogo.js | Nombre, precio y disponibilidad de cada presentación |
| assets/logo-neko.png | Sello rojo transparente de uso web y favicon |
| assets/tuco.webp y mesa-pollo.webp | Las dos escenas de la portada |
| assets/{pollo,carne,pescado,mix}-{50,100,150}.webp | Fotos del catálogo por sabor y peso |
| assets/ | Recursos y licencias locales. Incluye también archivos de propuestas anteriores |
| contexto/ | Logo original entregado por el dueño y capturas de referencia del catálogo y las preguntas. Los archivos de la raíz prevalecen sobre las capturas |

## Identidad y decisiones acordadas

- Estética de paquetería artesanal japonesa. Fondo marrón nogal #39291F, papel crudo #F5EDDD, tinta oscura y sello rojo. Tono adulto y cálido. Textos breves, en español argentino con voseo.
- Yuji Boku para las letras en toda la web, con cifras de DM Sans para distinguir bien los pesos, precios y cantidades. El título se lee en español.
- Inspiraciones visuales [Pro Plan](https://promociones.purina.com.ar/purina-pro-plan) para la portada inmersiva y [Muslo](https://www.barfmuslo.com/) para exhibición y selección de productos. NEKO tiene su propia identidad y vende alimento complementario.
- Sin encabezado, menú fijo ni botón «Elegí tu pedido» en la portada. Conservar el pie con accesos rápidos. El usuario pidió evitar exceso de texto y formularios antes de la venta.
- Sobre el catálogo, sellos impresos directamente en papel con borde irregular y sin textura de madera. El peso elegido lleva el sello NEKO. Los sabores llevan sellos de gallina, vaca, pez o los tres en Mix. «Lo quiero» comparte el marco de los pesos. Abrir una línea o cambiar el peso o el sabor reproduce assets/sello.mp3. Al tocar «Lo quiero», se estampa una huella grande en el centro con un único maullido breve (assets/miau.mp3). Las huellas llevan al botón flotante «Mi pedido», visible al agregar el primer producto. Allí se elige envío o retiro. Solo Confirmar abre whatsapp://send. Si la página sigue visible, aparece una alternativa manual para el navegador. La selección se estampa en rojo.
- Después de los productos aparecen «Asesorados por veterinarios», envasado al vacío y cadena de frío. Conservar «Sobre NEKO» con preguntas en negrita y respuestas en peso normal, sangría y línea roja. No sustituir el texto de asesoramiento por una afirmación de formulación.

## Último cambio y próxima revisión

La portada empieza con la foto a pantalla completa. El sello transparente e inclinado cae a los 460 ms y golpea a los 720 ms. El golpe reproduce assets/sello-neko.mp3 si el navegador permite el audio automático. La página tiembla 230 ms. «Comida real para tu gato.» queda por delante, superpuesta ligeramente sobre el borde inferior de NEKO. El título y el sello siguen separados y se escalan juntos.

Después de precargar la portada y las fuentes (con una espera de 1,65 a 3,4 segundos), en celular se desplazan las capas durante 950 ms hasta dejar el catálogo a 62 svh. En escritorio se reduce la portada a 76 dvh durante 850 ms. La segunda foto se solicita a partir de los tres segundos. La transición muestra el selector de líneas. La línea complementaria abre el catálogo. La completa muestra un aviso de próximo lanzamiento. Si la persona ya empezó a desplazarse, se pausa la transición. Con movimiento reducido se muestra directamente la versión compacta.

Se verificó la transición en Chromium con vistas de celular vertical y horizontal y de escritorio, incluyendo desplazamiento manual y movimiento reducido.

## Oferta y pedido

| Individual | Contenido | Combo | Contenido semanal | Total |
| --- | --- | --- | --- | --- |
| NEKO 50 | 50 g | COMBO 01 | 7 × 50 g | 350 g |
| NEKO 100 | 100 g | COMBO 02 | 7 × 100 g | 700 g |
| NEKO 150 | 150 g | COMBO 03 | 7 × 150 g | 1,05 kg |

Dos fichas fotográficas, una individual y una semanal. Cada una mantiene sus opciones y cantidad. Hay pollo, carne y pescado. Los combos permiten elegir siete de un sabor o Mix de 3 pollo, 2 carne y 2 pescado. Solo pollo tiene stock inicial, tanto en individuales como en combos. Para habilitar otros sabores, editá el stock por peso en el panel. Mix se controla por separado. Suscripción semanal opcional solo para combos. «Lo quiero» agrega al carrito. Los productos iguales se agrupan por presentación, peso, sabor y suscripción. El contador suma unidades y el resumen cuenta siete sobres por combo. No hay pagos, registro ni suscripción automática. Verificar el mensaje sin enviarlo.

**Mantener los precios pendientes hasta que el dueño los entregue.** El valor null indica «Consultar precio». Los precios de los combos se cargan por combo completo según el peso de cada sobre.

## Antes de publicar

- WhatsApp está configurado en config.js con el número argentino +54 9 298 431-8657. El cliente revisa el mensaje y toca Enviar en WhatsApp. Mientras esté vacío se muestra el mensaje para copiar. Los pedidos y suscripciones se coordinan por chat. El carrito se conserva en el navegador con localStorage. Los precios y el stock se vuelven a leer del catálogo al recargar. Abrir WhatsApp no vacía el pedido porque la web desconoce si el cliente lo envió.
- En instagramHandle escribí el usuario. En deliveryZones y deliveryDays escribí frases completas sin el punto final. En individuales y combos cargá números en pesos sin separadores de miles.
- El sello transparente adaptado está en assets/logo-neko.png. Reemplazalo allí para actualizar también el favicon. En config.js, heroPhoto y secondPhoto definen las dos fotos panorámicas de portada. Usá una proporción de 2,3 a 1 con el sujeto a la derecha. Para usar video, completá video con la ruta de un MP4. Las fotos de producto se reemplazan por sabor en productPhotos. Usá imágenes de la presentación completa, incluidos los siete sobres en los combos. En index.html actualizá el alt, el src inicial y og:image con la URL pública absoluta de la foto. Agregá og:url cuando tengas el dominio.
- Confirmá con la responsable veterinaria la composición y los plazos de conservación, especialmente las 48 horas en heladera. Las escenas de portada son recreaciones con IA. El catálogo usa las fotos provistas. Verificá las afirmaciones comerciales y el rotulado antes de publicar.

## Calculadora opcional bajo cada producto

El peso visual es un rango de referencia por categoría. Para Grande se supuso 5,5 a 7 kg. El peso manual tiene prioridad mientras esté abierto su desplegable.

La tabla porciones en config.js arranca vacía. Cargá solo pautas validadas para la receta. Cada objeto lleva etapa (Cachorro, Adulto o Grande), contextura (Delgado, Ideal o Sobrepeso), castrado (Sí o No), desdeKg, hastaKg y gramos diarios. Los tres últimos son números. Se usa la primera regla que cubre el perfil y todo su rango de peso o el peso exacto. Los gramos ingresados por el visitante tienen prioridad.

Sin pauta, se ofrece consultar la porción. Con gramos diarios se divide el consumo semanal por el tamaño elegido (50, 100 o 150 g) y se redondea hacia arriba. Se cuentan como mínimo cuatro sobres para servir a diario y descartar sobrantes a las 48 horas. El cálculo se expresa en sobres individuales incluso para un combo de siete.


