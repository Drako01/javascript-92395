# Ejercicios de asincronía, promesas, fetch y renderizado dinámico

Resolver los ejercicios usando los archivos del proyecto. La idea es practicar temporizadores, promesas,
peticiones con `fetch`, datos JSON, renderizado dinámico, modo oscuro y consumo de APIs.

## Preparación

1. Abrir el proyecto en el navegador usando un servidor local.
2. Abrir la consola con `F12` o clic derecho, `Inspeccionar`.
3. Usar `products.html` para practicar con `productos.json`.
4. Usar `movies.html` para practicar con la API de películas.
5. Probar cada ejercicio mirando la consola y la página.

## Repaso de DOM del proyecto

1. Seleccionar el elemento `body` y guardarlo en una variable llamada `cuerpo`.
2. Seleccionar el botón con id `toggle-dark-mode`.
3. Seleccionar el `header` y mostrarlo por consola.
4. Seleccionar el `footer` y mostrarlo por consola.
5. Seleccionar el elemento con id `titulo`.
6. Leer el texto del `h1` y mostrarlo por consola.
7. Cambiar el `<title>` de la página usando el texto del `h1`.
8. Crear un párrafo nuevo y agregarlo al footer.
9. Crear una función `crearParrafoFooter(texto)` que agregue un párrafo al footer.
10. Usar esa función para mostrar el texto `"Clase 08 - Asincronía"`.

## Navbar dinámica

1. Crear un array llamado `links` con los textos `"Index"`, `"Movies"`, `"Products"` y `"Contact"`.
2. Crear desde JavaScript un `nav` con una lista `ul`.
3. Crear un `li` por cada elemento del array.
4. Crear un enlace `a` por cada elemento del array.
5. Usar `toLowerCase()` para armar el `href` de cada enlace.
6. Agregar cada enlace dentro del `ul`.
7. Agregar el `ul` dentro del `nav`.
8. Agregar el `nav` dentro del `header`.
9. Agregar una clase CSS llamada `navbar` al contenedor de navegación.
10. Agregar un logo al inicio de la lista usando una etiqueta `img`.

## Modo oscuro

1. Crear una función `activarModoOscuro` que agregue la clase `dark` al `body`.
2. Crear una función `desactivarModoOscuro` que quite la clase `dark` del `body`.
3. Crear una función `alternarModoOscuro` usando `classList.toggle`.
4. Agregar un evento `click` al botón de modo oscuro.
5. Cambiar el texto del botón a `"Modo Claro"` cuando el modo oscuro esté activo.
6. Cambiar el texto del botón a `"Modo Oscuro"` cuando el modo oscuro esté desactivado.
7. Guardar en `localStorage` el valor `"dark"` cuando el modo oscuro esté activo.
8. Guardar en `localStorage` un string vacío cuando el modo oscuro esté desactivado.
9. Leer el valor de `localStorage` al cargar la página.
10. Si el valor guardado es `"dark"`, aplicar automáticamente la clase `dark` al `body`.

## Operador ternario

1. Crear una variable `edad` y guardar `"Mayor"` o `"Menor"` usando un operador ternario.
2. Crear una variable `stock` y guardar `"Disponible"` si es mayor a `0`, o `"Sin stock"` si no.
3. Crear una variable `tema` que valga `"dark"` si el `body` tiene la clase `dark`, o `""` si no.
4. Crear una función `obtenerTextoBoton` que devuelva `"Modo Claro"` o `"Modo Oscuro"` según el tema.
5. Usar el operador ternario para decidir si un precio tiene envío gratis.
6. Usar el operador ternario para mostrar `"Oferta"` cuando un precio sea menor a `1000`.
7. Usar el operador ternario para mostrar `"Producto caro"` cuando un precio sea mayor a `10000`.
8. Usar el operador ternario para definir una clase CSS según el stock de un producto.
9. Usar el operador ternario dentro de un template string.
10. Reescribir un `if/else` simple usando operador ternario.

## `setTimeout`

1. Mostrar en consola `"Inicio"` y luego `"Fin"` después de 2 segundos.
2. Mostrar el texto `"Cargando productos..."` en pantalla y ocultarlo después de 3 segundos.
3. Cambiar el color del `body` después de 1 segundo.
4. Cambiar el texto del `h1` después de 2 segundos.
5. Crear una función `mostrarMensajeTardio(mensaje, tiempo)` que use `setTimeout`.
6. Llamar a `mostrarMensajeTardio` con tres mensajes distintos.
7. Crear un botón que muestre un mensaje en pantalla 1 segundo después del click.
8. Crear una tarjeta que aparezca 2 segundos después de cargar la página.
9. Mostrar un `alert` después de 5 segundos.
10. Mostrar en consola el orden de ejecución de tres `setTimeout` con tiempos diferentes.

## `setInterval`

1. Crear un intervalo que muestre `"Hola"` cada segundo.
2. Crear un contador que aumente cada segundo.
3. Mostrar el contador en consola.
4. Mostrar el contador dentro de un párrafo en el HTML.
5. Crear un botón para iniciar el contador.
6. Crear un botón para detener el contador.
7. Usar `clearInterval` para detener el intervalo.
8. Crear un contador regresivo desde `10` hasta `0`.
9. Cuando el contador llegue a `0`, detener el intervalo automáticamente.
10. Mostrar el texto `"Tiempo terminado"` cuando el contador llegue a `0`.

## Cronómetro

1. Crear las variables `segundos`, `minutos` y `horas`.
2. Crear una función `formatearNumero(numero)` que agregue un `0` adelante si el número es menor a `10`.
3. Crear un intervalo que aumente los segundos cada 1 segundo.
4. Cuando `segundos` llegue a `60`, reiniciarlo en `0` y aumentar `minutos`.
5. Cuando `minutos` llegue a `60`, reiniciarlo en `0` y aumentar `horas`.
6. Mostrar el cronómetro en formato `HH:MM:SS`.
7. Mostrar el cronómetro dentro del HTML.
8. Crear un botón para iniciar el cronómetro.
9. Crear un botón para pausar el cronómetro.
10. Crear un botón para reiniciar el cronómetro a `00:00:00`.

## Promesas

1. Crear una promesa que se resuelva con el texto `"Promesa resuelta"`.
2. Consumir la promesa usando `.then`.
3. Crear una promesa que se rechace con el texto `"Promesa rechazada"`.
4. Consumir la promesa usando `.catch`.
5. Crear una promesa que se resuelva después de 2 segundos.
6. Crear una función `esperar(ms)` que devuelva una promesa resuelta después de cierta cantidad de tiempo.
7. Usar `esperar(1000).then(...)` para mostrar un mensaje después de 1 segundo.
8. Encadenar dos `.then` para transformar un texto.
9. Crear una promesa que resuelva un array de productos.
10. Recorrer el array recibido dentro del `.then`.

## `fetch` con archivo local

1. Usar `fetch("/productos.json")` y mostrar la respuesta por consola.
2. Convertir la respuesta usando `respuesta.json()`.
3. Mostrar los datos convertidos por consola.
4. Mostrar por consola la cantidad total de productos.
5. Mostrar por consola el nombre de cada producto.
6. Mostrar por consola el precio de cada producto.
7. Mostrar por consola solamente los productos con stock mayor a `100`.
8. Mostrar por consola solamente los productos con precio menor a `1000`.
9. Mostrar por consola la categoría de cada producto.
10. Crear una función `pedirProductos` que haga todo el pedido.

## `fetch` con `.then`

1. Crear una función `peticionProductos`.
2. Dentro de la función, usar `fetch("/productos.json")`.
3. Encadenar un `.then` para convertir la respuesta a JSON.
4. Encadenar otro `.then` para recibir los datos.
5. Recorrer los datos con `forEach`.
6. Mostrar cada producto con su índice.
7. Agregar un `.catch` para manejar errores.
8. Agregar un `.finally` para mostrar `"Petición finalizada"`.
9. Llamar a la función `peticionProductos`.
10. Probar qué ocurre si se escribe mal la ruta del archivo JSON.

## `fetch` con `async/await`

1. Crear una función `async` llamada `pedirProductosAsync`.
2. Usar `await fetch("/productos.json")`.
3. Guardar la respuesta en una variable.
4. Usar `await respuesta.json()`.
5. Guardar los datos en una variable `productos`.
6. Mostrar los productos por consola.
7. Agregar `try/catch` para manejar errores.
8. Agregar un `finally` para mostrar `"Finalizado"`.
9. Llamar a la función.
10. Comparar el código con la versión usando `.then`.

## Renderizar productos con `createElement`

1. Seleccionar el contenedor con id `cards`.
2. Pedir los productos desde `productos.json`.
3. Crear una función `crearCardProducto(producto)`.
4. Dentro de la función, crear un `div`.
5. Agregar al `div` la clase `card`.
6. Crear una etiqueta `img` para la imagen del producto.
7. Crear un `h5` para el nombre.
8. Crear párrafos para descripción, precio y stock.
9. Agregar todos los elementos dentro de la tarjeta.
10. Agregar la tarjeta dentro del contenedor `cards`.

## Renderizar productos con `innerHTML`

1. Seleccionar el contenedor `cards`.
2. Pedir los productos desde `productos.json`.
3. Recorrer los productos con `forEach`.
4. Crear un `div` por cada producto.
5. Usar `innerHTML` para armar la estructura de Bootstrap.
6. Mostrar la imagen del producto.
7. Mostrar el nombre del producto.
8. Mostrar la descripción.
9. Mostrar el precio y el stock.
10. Agregar un botón `"Comprar"` en cada tarjeta.

## Renderizar productos con `map` y `join`

1. Seleccionar el contenedor `cards`.
2. Pedir los productos desde `productos.json`.
3. Crear una función `renderizarProductos(productos)`.
4. Dentro de la función, usar `productos.map`.
5. Convertir cada producto en un string HTML.
6. Usar `join("")` para unir todos los strings.
7. Asignar el resultado a `cards.innerHTML`.
8. Mostrar la categoría de cada producto.
9. Mostrar un texto `"Sin stock"` cuando el stock sea `0`.
10. Mostrar un texto `"Disponible"` cuando el stock sea mayor a `0`.

## Filtros sobre productos

1. Pedir los productos desde `productos.json`.
2. Crear un array con productos de precio mayor a `1000`.
3. Renderizar solamente esos productos.
4. Crear un array con productos de stock mayor a `100`.
5. Renderizar solamente esos productos.
6. Crear un array con productos de la categoría `"Pastas"`.
7. Renderizar solamente esos productos.
8. Crear un input de búsqueda por nombre.
9. Filtrar los productos mientras el usuario escribe.
10. Renderizar el resultado filtrado en tiempo real.

## Ordenamiento de productos

1. Pedir los productos desde `productos.json`.
2. Crear una copia del array de productos.
3. Ordenar la copia por precio de menor a mayor.
4. Renderizar el resultado ordenado.
5. Ordenar una copia por precio de mayor a menor.
6. Ordenar una copia por nombre alfabéticamente.
7. Ordenar una copia por stock de mayor a menor.
8. Crear botones para cambiar el orden.
9. Cada botón debe renderizar el array con un orden distinto.
10. Evitar modificar el array original.

## API externa de películas

1. Crear una constante `API_URL` con el valor `"https://ghibliapi.vercel.app/films/"`.
2. Crear una función `fetchAllMovies`.
3. Usar `fetch(API_URL)` para pedir las películas.
4. Convertir la respuesta a JSON.
5. Guardar los datos en un array llamado `arrayAllMovies`.
6. Mostrar por consola la cantidad de películas.
7. Mostrar por consola el título de cada película.
8. Mostrar por consola el director de cada película.
9. Mostrar por consola el año de estreno.
10. Manejar errores con `try/catch`.

## Renderizar películas

1. Seleccionar el contenedor con id `results`.
2. Crear una función `renderMovies(movies)`.
3. Usar `map` para transformar cada película en HTML.
4. Mostrar la imagen de la película.
5. Mostrar el título.
6. Mostrar el director.
7. Mostrar el año de estreno.
8. Agregar un botón `"Detalles"`.
9. Agregar un botón de favorito.
10. Usar `join("")` antes de asignar el HTML al contenedor.

## Buscador de películas

1. Crear un input en `movies.html` para buscar películas.
2. Guardar todas las películas en `arrayAllMovies`.
3. Escuchar el evento `input` del buscador.
4. Tomar el texto escrito por el usuario.
5. Convertir el texto a minúsculas.
6. Filtrar las películas cuyo título incluya el texto buscado.
7. Renderizar el resultado filtrado.
8. Si no hay resultados, mostrar el mensaje `"No se encontraron películas"`.
9. Agregar un botón para limpiar la búsqueda.
10. Al limpiar la búsqueda, volver a renderizar todas las películas.

## Favoritos con `localStorage`

1. Crear un array vacío llamado `favoritos`.
2. Agregar un botón de favorito a cada película.
3. Cuando se haga click, guardar la película en `favoritos`.
4. Guardar el array en `localStorage` usando `JSON.stringify`.
5. Leer los favoritos desde `localStorage` usando `JSON.parse`.
6. Mostrar cuántas películas favoritas hay.
7. Evitar agregar dos veces la misma película.
8. Crear una función `esFavorita(id)` para verificar si ya existe.
9. Cambiar el texto del botón si la película ya es favorita.
10. Crear un botón para borrar todos los favoritos.

## Detalles de películas

1. Agregar un botón `"Detalles"` a cada película.
2. Al hacer click, mostrar la descripción de la película en consola.
3. Mostrar la descripción dentro de la tarjeta.
4. Crear una función `mostrarDetalles(movie)`.
5. Mostrar también el puntaje `rt_score`.
6. Mostrar el título original si existe en los datos.
7. Crear un contenedor especial para mostrar la película seleccionada.
8. Al hacer click en detalles, renderizar la película seleccionada en ese contenedor.
9. Agregar un botón para cerrar los detalles.
10. Evitar que se dupliquen los detalles al hacer muchos clicks.

## Manejo de errores

1. Crear una función que pida una URL incorrecta.
2. Manejar el error con `.catch`.
3. Manejar el error con `try/catch`.
4. Mostrar un mensaje de error dentro del HTML.
5. Crear una función `renderError(mensaje)`.
6. Si falla la carga de productos, mostrar `"No se pudieron cargar los productos"`.
7. Si falla la carga de películas, mostrar `"No se pudieron cargar las películas"`.
8. Agregar un botón `"Reintentar"`.
9. Al hacer click en `"Reintentar"`, volver a pedir los datos.
10. Mostrar en consola el objeto de error completo.

## Estados de carga

1. Crear una función `mostrarCargando`.
2. Crear una función `ocultarCargando`.
3. Mostrar `"Cargando..."` antes de hacer un `fetch`.
4. Ocultar el mensaje cuando los datos hayan llegado.
5. Ocultar el mensaje si ocurre un error.
6. Usar `finally` para ocultar el mensaje.
7. Agregar una clase CSS para destacar el estado de carga.
8. Mostrar un spinner de Bootstrap mientras se cargan los productos.
9. Mostrar un spinner de Bootstrap mientras se cargan las películas.
10. Evitar que el usuario vea el contenedor vacío sin explicación.

## Integrador 1: productos dinámicos

Crear una página de productos completa usando `productos.json`.

Debe cumplir con estos puntos:

1. Pedir los productos usando `async/await`.
2. Mostrar un mensaje de carga mientras se esperan los datos.
3. Renderizar todos los productos en tarjetas.
4. Mostrar imagen, nombre, descripción, precio, stock y categoría.
5. Agregar un buscador por nombre.
6. Agregar un filtro por categoría.
7. Agregar botones para ordenar por precio.
8. Agregar un botón para limpiar filtros.
9. Manejar errores con `try/catch`.
10. Separar la lógica en funciones.

## Integrador 2: catálogo de películas

Crear una página de películas usando la API de Studio Ghibli.

Debe cumplir con estos puntos:

1. Pedir las películas con `fetch`.
2. Guardarlas en un array global llamado `arrayAllMovies`.
3. Renderizar todas las películas en tarjetas.
4. Mostrar imagen, título, director y año.
5. Agregar un buscador por título.
6. Agregar un filtro por director.
7. Agregar botón de favoritos.
8. Guardar favoritos en `localStorage`.
9. Mostrar detalles de una película seleccionada.
10. Mostrar un mensaje si no hay resultados.

## Integrador 3: mini tienda con carrito

Usar los productos de `productos.json` para crear una mini tienda.

Debe cumplir con estos puntos:

1. Cargar productos desde el JSON.
2. Renderizar cada producto con un botón `"Comprar"`.
3. Crear un array vacío llamado `carrito`.
4. Al hacer click en `"Comprar"`, agregar el producto al carrito.
5. Mostrar la cantidad de productos en el carrito.
6. Mostrar el total usando `reduce`.
7. Guardar el carrito en `localStorage`.
8. Recuperar el carrito al recargar la página.
9. Agregar un botón para vaciar el carrito.
10. Mostrar un mensaje cuando el carrito esté vacío.

## Integrador 4: dashboard asincrónico

Crear una pantalla que combine temporizadores, productos y películas.

Debe cumplir con estos puntos:

1. Mostrar un reloj que se actualice cada segundo.
2. Mostrar un botón para activar y desactivar modo oscuro.
3. Pedir productos desde `productos.json`.
4. Pedir películas desde la API externa.
5. Mostrar la cantidad total de productos.
6. Mostrar la cantidad total de películas.
7. Mostrar el producto más caro.
8. Mostrar la película más antigua.
9. Mostrar mensajes de carga independientes.
10. Manejar errores de cada petición por separado.

## Preguntas para repasar

1. ¿Qué significa que una tarea sea asincrónica?
2. ¿Para qué sirve `setTimeout`?
3. ¿Para qué sirve `setInterval`?
4. ¿Cómo se detiene un intervalo?
5. ¿Cuántos milisegundos tiene un segundo?
6. ¿Qué es una promesa?
7. ¿Qué estados puede tener una promesa?
8. ¿Qué devuelve `fetch`?
9. ¿Para qué sirve `respuesta.json()`?
10. ¿Qué diferencia hay entre `.then` y `async/await`?
11. ¿Para qué sirve `try/catch`?
12. ¿Para qué sirve `finally`?
13. ¿Qué diferencia hay entre `forEach` y `map`?
14. ¿Por qué se usa `join("")` después de `map` al renderizar HTML?
15. ¿Para qué sirve `localStorage`?
16. ¿Qué hace `classList.toggle`?
17. ¿Por qué conviene separar una función de pedido de datos de una función de renderizado?
18. ¿Qué puede pasar si se usa `innerHTML` con datos escritos por usuarios?
19. ¿Por qué hay que manejar errores cuando se consume una API?
20. ¿Qué debería ver el usuario mientras una petición está cargando?

## Autor

[Alejandro Di Stefano](https://github.com/Drako01)
