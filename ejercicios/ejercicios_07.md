# Ejercicios de DOM y eventos

Resolver los ejercicios usando `index.html` y `assets/js/index.js`. La idea es practicar cómo JavaScript
puede leer, modificar, crear y escuchar elementos del HTML.

## Preparación

1. Abrir el proyecto en el navegador.
2. Abrir la consola con `F12` o clic derecho, `Inspeccionar`.
3. Trabajar en `assets/js/index.js`.
4. Probar cada ejercicio mirando la página y la consola.

## Seleccionar elementos del DOM

1. Mostrar por consola el objeto `document`.
2. Guardar en una variable el título actual de la página usando `document.title`.
3. Mostrar el título de la página por consola.
4. Seleccionar la etiqueta `<title>` usando `getElementsByTagName`.
5. Seleccionar el primer `<h1>` usando `getElementsByTagName`.
6. Seleccionar el `<h1>` usando `getElementById`.
7. Seleccionar todos los elementos con clase `contenedor`.
8. Mostrar por consola cuántos contenedores hay.
9. Mostrar por consola el primer contenedor.
10. Mostrar por consola el texto interno del segundo contenedor.
11. Seleccionar el elemento `main` usando `querySelector`.
12. Seleccionar el footer usando `querySelector`.
13. Seleccionar todos los botones con clase `button_grey`.
14. Mostrar por consola el texto del primer botón.
15. Mostrar por consola el texto del segundo botón.

## Leer y modificar contenido

1. Cambiar el texto del `<h1>` por `"Clase 07 - DOM"`.
2. Cambiar el `document.title` por el mismo texto que tiene el `<h1>`.
3. Crear un array con tres títulos posibles y asignar el segundo título al `<h1>`.
4. Mostrar por consola la diferencia entre `innerText` e `innerHTML` en el primer contenedor.
5. Cambiar el contenido del primer contenedor usando `innerText`.
6. Cambiar el contenido del segundo contenedor usando `innerHTML` e incluir una etiqueta `<strong>`.
7. Cambiar el texto del elemento con id `tituloPersonas` por `"Personas cargadas"`.
8. Cambiar el texto del primer botón por `"Cambiar colores"`.
9. Cambiar el texto del segundo botón por `"Agregar producto"`.
10. Crear un párrafo dentro del footer con el texto `"Hola desde Coder | 2026"`.

## Crear elementos con JavaScript

1. Crear un elemento `<p>` con `document.createElement`.
2. Asignarle el texto `"Hola desde JavaScript"`.
3. Agregar el párrafo al footer usando `appendChild`.
4. Crear un elemento `<section>` y agregarlo dentro de `main`.
5. Crear un elemento `<h2>` con el texto `"Productos"` y agregarlo dentro de la sección.
6. Crear un elemento `<ul>` y agregarlo dentro de la sección.
7. Asignarle el id `"lista-productos"` al `<ul>`.
8. Crear un elemento `<li>` con el texto `"Yerba"` y agregarlo al `<ul>`.
9. Crear otro `<li>` con el texto `"Azucar"` y agregarlo al mismo `<ul>`.
10. Crear una función `crearItem(texto)` que cree un `<li>`, le asigne texto y lo devuelva.

## Cargar arrays en el DOM

1. Crear un array de nombres con al menos cinco personas.
2. Crear una función `cargarPersonas` que recorra el array.
3. Dentro de la función, seleccionar el `<ul id="personas">`.
4. Crear un `<li>` por cada nombre.
5. Asignar el nombre usando `innerText` o `textContent`.
6. Agregar cada `<li>` al `<ul>` usando `appendChild`.
7. Cambiar el título `tituloPersonas` por `"Personas cargadas"`.
8. Llamar a la función `cargarPersonas`.
9. Crear un array de cursos y cargarlo dentro de una nueva lista en el `main`.
10. Crear una función reutilizable `cargarLista(array, idLista)` que cargue cualquier array en una lista.

## Cargar arrays de objetos en el DOM

Usar este array como base:

```js
const productos = [
    { id: 1, nombre: "Azucar", precio: 1580, stock: 1500 },
    { id: 2, nombre: "Yerba", precio: 1980, stock: 360 },
    { id: 3, nombre: "Chocolate", precio: 15080, stock: 160 },
    { id: 4, nombre: "Coca Cola", precio: 3200, stock: 290 },
    { id: 5, nombre: "Pepsi", precio: 3105, stock: 180 },
];
```

1. Crear una función `cargarProductos` que recorra el array `productos`.
2. Crear una lista `<ul>` con id `"productos-id"`.
3. Por cada producto, crear un `<li>`.
4. Mostrar en cada `<li>` el `id`, `nombre`, `precio` y `stock`.
5. Agregar la lista completa dentro del `main`.
6. Usar este formato:

   ```txt
   ID: 1, Nombre: Azucar, Precio: $1580.-, Stock: 1500 Unid.
   ```

7. Agregar una propiedad `categoria` a cada producto y mostrarla también.
8. Mostrar solamente los productos con stock mayor a `200`.
9. Mostrar solamente los productos con precio menor a `5000`.
10. Crear un título `"Listado de productos"` antes de la lista.

## Eventos con click

1. Seleccionar el primer botón con `querySelectorAll`.
2. Agregar un evento `click` al primer botón.
3. Cuando el usuario haga click, mostrar `"Hizo click"` en consola.
4. Cuando el usuario haga click, cambiar el color de fondo del `body`.
5. Cuando el usuario haga click, cambiar el color del texto del `body`.
6. Cambiar el texto del botón después del click por `"Color cambiado"`.
7. Crear un contador que aumente cada vez que se hace click en el botón.
8. Mostrar el contador por consola.
9. Crear un párrafo en el HTML para mostrar cuántas veces se hizo click.
10. Actualizar el párrafo cada vez que se hace click.

## Eventos con mouse

1. Agregar un evento `mouseover` al primer contenedor.
2. Cuando el mouse pase por encima, cambiar el color del `<h4>` a verde.
3. Agregar un evento `mouseover` al segundo contenedor.
4. Cuando el mouse pase por encima, cambiar el color del `<h4>` a azul.
5. Agregar un evento `mouseover` al tercer contenedor.
6. Cuando el mouse pase por encima, cambiar el color del `<h4>` a rojo.
7. Agregar un evento `mouseover` al cuarto contenedor.
8. Cuando el mouse pase por encima, cambiar el color del `<h4>` a amarillo.
9. Agregar un evento `mouseout` para volver el color del `<h4>` a negro.
10. Crear una función `cambiarColorContenedor(contenedor, color)` para no repetir tanto código.

## Agregar productos con un botón

Usar este array:

```js
const nuevosProductos = [
    { id: 6, nombre: "Yerba Saborizada", precio: 1980, stock: 360 },
    { id: 7, nombre: "Chocolate Blanco", precio: 15080, stock: 160 },
    { id: 8, nombre: "Coca Cola Zero", precio: 3200, stock: 290 },
    { id: 9, nombre: "Pepsi Cero", precio: 3105, stock: 180 },
];
```

1. Seleccionar el segundo botón.
2. Crear una variable `indiceProducto` que empiece en `0`.
3. Agregar un evento `click` al segundo botón.
4. En cada click, seleccionar la lista con id `"productos-id"`.
5. Agregar solamente un producto por click.
6. Usar `indiceProducto` para saber qué producto agregar.
7. Después de agregar el producto, aumentar `indiceProducto` en `1`.
8. Cuando ya no queden productos, mostrar un `alert`.
9. Deshabilitar el botón cuando ya no queden productos usando `disabled = true`.
10. Cambiar el texto del botón a `"Sin productos"` cuando ya no queden productos.

## Estilos desde JavaScript

1. Cambiar el color de fondo del `body`.
2. Cambiar el color del texto del `body`.
3. Cambiar el tamaño de letra del `<h1>`.
4. Cambiar el color de todos los `<h4>`.
5. Agregar un borde a cada contenedor.
6. Agregar un margen interno a cada contenedor.
7. Cambiar el color de fondo del footer.
8. Cambiar el color de texto del footer.
9. Cambiar el estilo del botón cuando se hace click.
10. Crear una función `aplicarTemaOscuro` que cambie varios estilos del sitio.

## Integrador 1: personas

Crear una pequeña sección de personas.

Debe cumplir con estos puntos:

1. Crear un array de personas.
2. Crear una sección dentro de `main`.
3. Crear un título `"Listado de personas"`.
4. Crear una lista `<ul>`.
5. Cargar cada persona como un `<li>`.
6. Agregar un botón `"Agregar persona"`.
7. Crear otro array con personas nuevas.
8. Cada click del botón debe agregar una persona nueva.
9. Cuando no queden personas nuevas, mostrar un `alert`.
10. Cambiar el texto del botón cuando no haya más personas.

## Integrador 2: productos

Crear una sección de productos usando arrays de objetos.

Debe cumplir con estos puntos:

1. Crear un array de productos con `id`, `nombre`, `precio` y `stock`.
2. Crear una sección dentro de `main`.
3. Crear un título `"Productos disponibles"`.
4. Crear una lista `<ul>`.
5. Mostrar cada producto con un formato claro.
6. Crear un botón para agregar productos nuevos.
7. Agregar un producto nuevo por cada click.
8. Pintar de verde los productos con stock mayor a `200`.
9. Pintar de rojo los productos con stock menor o igual a `200`.
10. Mostrar un mensaje cuando todos los productos hayan sido agregados.

## Integrador 3: mini carrito visual

Usar este array:

```js
const productosCarrito = [
    { id: 1, nombre: "Yerba", precio: 2500 },
    { id: 2, nombre: "Azucar", precio: 1200 },
    { id: 3, nombre: "Cafe", precio: 4200 },
];
```

Debe cumplir con estos puntos:

1. Mostrar los productos en una lista.
2. Crear un botón `"Agregar al carrito"` para cada producto.
3. Crear un array vacío llamado `carrito`.
4. Cuando se haga click en un botón, agregar el producto al carrito.
5. Mostrar en pantalla cuántos productos hay en el carrito.
6. Mostrar en pantalla el total del carrito.
7. Usar `reduce` para calcular el total.
8. Usar `createElement` para crear los elementos.
9. Usar `addEventListener` para los clicks.
10. Mostrar el carrito en otra lista.

## Desafío extra

Crear una pantalla completa desde JavaScript:

1. Dejar el `main` vacío usando `innerHTML = ""`.
2. Crear un título principal.
3. Crear una sección de productos.
4. Crear una sección de carrito.
5. Crear botones para agregar productos.
6. Mostrar la cantidad total de productos agregados.
7. Mostrar el precio total.
8. Cambiar estilos desde JavaScript.
9. Usar funciones para separar responsabilidades.
10. Evitar repetir código innecesariamente.

## Preguntas para repasar

1. ¿Qué es el DOM?
2. ¿Qué representa `document`?
3. ¿Cuál es la diferencia entre `innerText` e `innerHTML`?
4. ¿Para qué sirve `createElement`?
5. ¿Para qué sirve `appendChild`?
6. ¿Qué hace `querySelector`?
7. ¿Qué hace `querySelectorAll`?
8. ¿Qué diferencia hay entre `getElementById` y `getElementsByClassName`?
9. ¿Qué es un evento?
10. ¿Para qué sirve `addEventListener`?
11. ¿Qué evento se usa para detectar un click?
12. ¿Qué evento se usa cuando el mouse pasa por encima?
13. ¿Qué significa que una lista empiece en índice `0`?
14. ¿Por qué conviene usar funciones cuando se repite código?
15. ¿Por qué hay que verificar si todavía quedan productos antes de agregarlos?

## Autor

[Alejandro Di Stefano](https://github.com/Drako01)
