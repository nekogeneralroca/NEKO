# NEKO · Administración del catálogo

## Actualizar una tienda existente

Primero reemplazá app.js y styles.css en la raíz de tu tienda con los archivos de NEKO-actualizar-stock.zip. Conservá catalogo.js y config.js. Esperá a que termine la publicación de la tienda antes de guardar desde el nuevo panel. No uses el panel viejo para editar el nuevo formato.

Abrí el nuevo NEKO-admin.html en tu equipo. Conectá con GitHub o elegí «Abrir un catálogo local existente» para leer tu archivo catalogo.js. El panel convierte la disponibilidad anterior de cada peso en la misma selección para todos sus sabores. Si 50 g estaba agotado, marcá Pescado para ofrecer solo ese sabor. Los datos se modifican al guardar en GitHub o al reemplazar el archivo por la descarga local.

## Probar sin repositorio

1. Abrí NEKO-admin.html en tu navegador y elegí **Probar sin GitHub**. El panel local empieza con los seis productos originales y los precios en blanco cada vez que entrás a este modo.
2. Editá los nombres de las presentaciones, precios en pesos argentinos enteros y disponibilidad. Para los combos, cargá el precio de los siete sobres juntos. Un campo vacío mantiene «Consultar precio». Cada peso comparte el precio entre sabores. El stock se marca por separado para Pollo, Carne, Pescado y, en combos, Mix. «Todos» activa o desactiva el peso completo. Controlá los combos y el Mix por separado, incluso si se agotó un sabor individual.
3. Elegí **Descargar catalogo.js** y reemplazá el archivo del mismo nombre en la carpeta de la tienda. Abrí index.html para ver el resultado. Guardá una copia del archivo anterior por si querés volver atrás.

## Preparar el repositorio

1. Creá un repositorio de GitHub exclusivo para esta tienda. Descomprimí NEKO-tienda.zip y subí su contenido en la raíz de la rama predeterminada. Deben quedar index.html, catalogo.js, config.js, styles.css, app.js y assets/. Si ya cargaste precios en modo local, usá tu último catalogo.js.
2. Cuando quieras publicar, en **Settings → Pages → Deploy from a branch** elegí la rama predeterminada y la carpeta raíz. Esto hará públicos la tienda, el teléfono y los datos del catálogo. Conservá el administrador en tu computadora.
3. En tu cuenta entrá en **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**. Elegí el propietario, un vencimiento corto, **Only select repositories** y solo el repositorio de la tienda. En **Repository permissions** asigná **Contents → Read and write**. GitHub incluye Metadata de lectura. El token permite modificar otros archivos del mismo repositorio, por eso conviene dedicarlo solo a NEKO.
4. Guardá el token en un gestor de contraseñas. Nunca lo subas a GitHub, lo pegues en el chat ni lo escribas en config.js. Si se expone, revocalo y creá otro.

## Editar desde tu computadora

Abrí tu copia de **NEKO-admin.html**. Ingresá usuario/repositorio o la URL del repositorio y el token. Conectar consulta la rama predeterminada y trae el catálogo. El panel mantiene el token en memoria solo durante la sesión. Elegí Salir para terminar. Usá una copia de confianza del archivo.

**Guardar en GitHub** crea un commit de catalogo.js en la rama predeterminada. La rama debe permitir esa escritura. Si GitHub rechaza el cambio, no se muestra como guardado. Si otra persona editó el catálogo, copiá tus cambios antes de recargar y volver a aplicarlos. Si se pierde la conexión, comprobá el último commit antes de reintentar. Pages puede tardar unos minutos en actualizar la tienda. Recargá la página para recibir los cambios.

La disponibilidad es manual. No se descuentan unidades al abrir WhatsApp. Los sabores agotados se tachan y no se pueden pedir. Solo se tacha un peso si no quedan sabores disponibles. Al elegir otra presentación disponible se habilita el botón. El mensaje para WhatsApp incluye cantidad, nombre, contenido y sabor, suscripción si corresponde, precio unitario y total. Con precio vacío consulta el importe. No incluye envío. Confirmá los importes y la disponibilidad antes de aceptar un pedido, ya que el cliente puede editar el mensaje.

## Archivos de trabajo

NEKO-portatil.html conserva los datos de la fecha en que se generó. Para actualizarlo con el catálogo local ejecutá `python3 portatil.py` desde la carpeta del proyecto. Para regenerar NEKO-admin.html a partir de admin/ ejecutá `python3 panel.py`. Ambos usan Python 3 y su biblioteca estándar.
