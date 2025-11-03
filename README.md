📱 Uso de la aplicación

Esta sección describe cómo usar la app en el navegador o dispositivo y qué esperar en cada pantalla.

1. Pantalla principal — Lista de productos
Al abrir la aplicación se muestra la lista de productos disponibles, obtenidos en tiempo real desde la API FakeStore.
Cada tarjeta muestra:
-Imagen del producto
-Título
-Precio
-Al tocar una tarjeta se navega a la pantalla de detalle del producto.
-El botón "Crear producto" permite ir al formulario para añadir un nuevo producto.

2. Crear un producto

1.Desde la pantalla principal, presionar el botón "Crear producto".

2.Completá los siguientes campos:

3.Título (obligatorio)

4.Descripción (obligatorio)

5.Precio (obligatorio, numérico, mayor a 0)

6.Imagen (URL de imagen pública)

7.Presionar "Crear Producto".
-Si faltan datos o hay errores, se mostrará un mensaje indicándolo.
-Si se crea correctamente:
-Se mostrará una alerta de éxito
-La aplicación abrirá automáticamente la pantalla de detalle del producto recién creado.

3. Ver detalle de un producto

En la pantalla de detalle se muestra:
-Imagen en tamaño grande
-Título del producto
-Descripción
-Precio

Desde esta pantalla se puede:
-Editar el producto → abre el formulario con los datos precargados
-Eliminar el producto → pide confirmación antes de borrar

4. Editar un producto

-Desde la pantalla de detalle, presionar "Editar".
-El formulario mostrará los campos del producto ya completados.
-Modificar los datos necesarios y presionar "Guardar cambios".
-Si la validación es correcta:
-Se mostrará una alerta de confirmación
-Se volverá automáticamente a la pantalla de detalle con los datos actualizados.

5. Eliminar un producto

-Desde la pantalla de detalle, presionar "Eliminar".
-Se mostrará una pantalla de confirmación.
-Si se confirma:
-El producto se elimina mediante la API.
-La aplicación vuelve a la lista de productos, ya actualizada.

6. Navegación

-La app utiliza Expo Router.
-Cada pantalla corresponde a un archivo dentro de la carpeta app/:
-Pantalla principal: app/index.js
-Detalle: app/detail.js
-Crear: app/create.js
-Editar: app/edit.js
-Eliminar: app/delete.js
-Se puede volver a la pantalla anterior con:
-Botón Back del navegador
-Botón atrás del dispositivo

7. Recomendaciones de uso

-Requiere conexión a Internet para cargar y modificar productos.
-Usar URLs de imagen que sean públicas y con https.
-Si los cambios no se reflejan inmediatamente, recargar la pantalla.

8. Mensajes y alertas

-La aplicación informa:
-Éxito → creación o actualización correcta
-Error → problemas con la API o validaciones

9. Comportamiento en desarrollo

-Si no ves los cambios reflejados, reiniciá el servidor de Expo:
-npx expo start --clear
-Para ejecutar en la web:
-npx expo start --web
