# Teoría clase 08: asincronía, promesas, fetch y renderizado dinámico

## Qué se trabajó en esta clase

En esta clase se continuó trabajando con JavaScript en el navegador, pero sumando un tema clave:
la asincronía.

Hasta ahora, muchos programas se ejecutaban de arriba hacia abajo, una línea después de la otra. En esta
clase vimos que algunas tareas no terminan inmediatamente. Por ejemplo:

- Esperar unos segundos antes de ejecutar una acción.
- Ejecutar una tarea cada cierto intervalo.
- Pedir datos a un archivo JSON.
- Pedir datos a una API externa.
- Convertir una respuesta HTTP a objetos de JavaScript.
- Renderizar tarjetas en el HTML con datos recibidos.

Los archivos principales usados en la clase fueron:

- `assets/js/index.js`: DOM, navbar, footer, modo oscuro y `localStorage`.
- `assets/js/products.js`: asincronía, `setTimeout`, `setInterval`, promesas, `fetch` y productos.
- `assets/js/movies.js`: `async/await`, API externa y renderizado de películas.
- `productos.json`: datos locales de productos.
- `products.html` y `movies.html`: contenedores donde se muestran los datos.

## Repaso: el DOM como base

Antes de hablar de asincronía, seguimos usando el DOM.

El DOM es la representación del HTML como objetos que JavaScript puede leer y modificar.

En el proyecto aparece esta abreviación:

```js
const D = document;
```

Esto permite escribir:

```js
const footer = D.querySelector("#footer");
```

en lugar de:

```js
const footer = document.querySelector("#footer");
```

No cambia el funcionamiento. Solo es una forma más corta de usar `document`.

## Leer y modificar el título

En `index.js` se toma el texto del `<h1>` y se usa para completar el `<title>` de la página.

```js
let titulo = D.getElementsByTagName("title")[0];
let h1Title = D.getElementById("titulo").innerText;

titulo.innerText = h1Title;
```

Paso a paso:

1. Se busca la etiqueta `<title>`.
2. Se busca el elemento con id `titulo`.
3. Se lee el texto visible del `<h1>` con `innerText`.
4. Se asigna ese texto al `<title>`.

Esto permite que cada página tenga un título de navegador relacionado con su encabezado principal.

## Crear contenido desde JavaScript

En la clase se siguió practicando la creación de elementos.

```js
const footer = D.querySelector("#footer");
let parrafoFooter = "Hola desde Coder | 2026 | CoderHouse - Todos los derechos reservados";
let parrafo = D.createElement("p");

parrafo.innerText = parrafoFooter;
footer.appendChild(parrafo);
```

Este código crea un párrafo y lo agrega dentro del footer.

La secuencia importante es:

1. Seleccionar el contenedor padre.
2. Crear el elemento nuevo.
3. Cargarle contenido.
4. Insertarlo en el DOM con `appendChild`.

## Crear una navegación dinámica

También se creó una barra de navegación desde JavaScript.

```js
const cabecera = D.getElementById("header");
const navegacion = D.createElement("div");
const nav = D.createElement("nav");
const ul = D.createElement("ul");

cabecera.appendChild(navegacion);
navegacion.appendChild(nav);
nav.appendChild(ul);
navegacion.className = "navbar";
```

Primero se arman las etiquetas:

- Un `div`.
- Un `nav`.
- Un `ul`.

Después se van agregando una dentro de otra.

La estructura final queda así:

```html
<header id="header">
    <div class="navbar">
        <nav>
            <ul></ul>
        </nav>
    </div>
</header>
```

## Cargar links desde un array

La navegación se completa recorriendo un array.

```js
const links = ["Index", "Movies", "Products", "Contact"];

for (const link of links) {
    const li = D.createElement("li");
    li.innerHTML = `<a href=${link.toLowerCase()}.html>${link}</a>`;
    ul.appendChild(li);
}
```

Por cada texto del array:

1. Se crea un `li`.
2. Se arma un enlace con `innerHTML`.
3. Se convierte el nombre a minúsculas con `toLowerCase`.
4. Se agrega el `li` dentro del `ul`.

Si `link` vale `"Movies"`, entonces:

```js
link.toLowerCase();
```

devuelve:

```txt
movies
```

Y el enlace queda apuntando a:

```html
movies.html
```

## Modo oscuro con clases

El botón de modo oscuro está en los HTML.

```html
<button id="toggle-dark-mode" class="btn btn-secondary">Modo Oscuro</button>
```

Desde JavaScript se selecciona así:

```js
const toggleDarkMode = D.getElementById("toggle-dark-mode");
```

Luego se define una función:

```js
const darkMode = (cuerpo) => {
    cuerpo.classList.toggle("dark");
    localStorage.setItem("theme", cuerpo.classList.contains("dark") ? "dark" : "");
};
```

Esta función hace dos cosas:

1. Agrega o quita la clase `dark` del `body`.
2. Guarda en `localStorage` el tema actual.

## `classList.toggle`

`classList` permite trabajar con clases CSS desde JavaScript.

```js
cuerpo.classList.toggle("dark");
```

Si el `body` no tiene la clase `dark`, la agrega.

Si el `body` ya tiene la clase `dark`, la quita.

En CSS existe esta regla:

```css
body.dark {
    background-color: rgb(28, 28, 28);
    color: rgb(234, 234, 234);
}
```

Entonces, cuando el `body` tiene la clase `dark`, cambia el fondo y el color del texto.

## `localStorage`

`localStorage` permite guardar datos simples en el navegador.

```js
localStorage.setItem("theme", "dark");
```

Ese dato queda guardado aunque se recargue la página.

Para leerlo:

```js
localStorage.getItem("theme");
```

En el proyecto se usa para recordar si el usuario eligió modo oscuro.

```js
localStorage.setItem("theme", cuerpo.classList.contains("dark") ? "dark" : "");
```

La parte:

```js
cuerpo.classList.contains("dark")
```

devuelve `true` si el `body` tiene la clase `dark`.

## Operador ternario

En la clase aparece un operador ternario.

```js
condicion ? valorSiEsVerdadero : valorSiEsFalso;
```

Ejemplo:

```js
const tema = cuerpo.classList.contains("dark") ? "dark" : "";
```

Si el `body` tiene la clase `dark`, `tema` vale `"dark"`.

Si no la tiene, `tema` vale `""`.

## Eventos y modo oscuro

El botón escucha el evento `click`.

```js
toggleDarkMode.addEventListener("click", () => {
    darkMode(cuerpo);

    if (localStorage.getItem("theme") === "dark") {
        cuerpo.classList.add("dark");
        toggleDarkMode.innerText = "Modo Claro";
    } else {
        toggleDarkMode.innerText = "Modo Oscuro";
    }
});
```

Cuando el usuario hace click:

1. Se ejecuta `darkMode(cuerpo)`.
2. Se consulta el valor guardado en `localStorage`.
3. Si el tema es `"dark"`, se muestra el texto `"Modo Claro"`.
4. Si no, se muestra el texto `"Modo Oscuro"`.

## Qué es la asincronía

La asincronía permite ejecutar tareas que no terminan inmediatamente sin bloquear todo el programa.

Ejemplos cotidianos:

- Pedir datos a un servidor.
- Esperar una respuesta de una API.
- Descargar un archivo.
- Esperar unos segundos para mostrar un mensaje.
- Ejecutar un reloj cada segundo.

JavaScript puede iniciar una tarea y continuar trabajando mientras esa tarea termina.

## Código sincrónico

El código sincrónico se ejecuta en orden.

```js
console.log("1ra tarea");
console.log("2da tarea");
console.log("3ra tarea");
```

La salida es:

```txt
1ra tarea
2da tarea
3ra tarea
```

Cada línea espera a que termine la anterior.

## `setTimeout`

`setTimeout` permite ejecutar una función después de cierta cantidad de milisegundos.

```js
setTimeout(() => {
    console.log("Finalizando programa...");
}, 600);
```

El segundo argumento indica el tiempo de espera.

```txt
1000 milisegundos = 1 segundo
```

Entonces:

- `300` son 0.3 segundos.
- `500` son 0.5 segundos.
- `1000` es 1 segundo.
- `10000` son 10 segundos.

## Ejemplo con funciones y `setTimeout`

En `products.js` hay un ejemplo comentado de flujo de ejecución.

```js
function funcionA() {
    console.log("Entrando a Funcion A");
    funcionB();
    console.log("Saliendo de Funcion A");
}

function funcionB() {
    console.log("Entrando a Funcion B");
    setTimeout(() => {
        console.log("Saliendo de Funcion B");
    }, 300);
}

function funcionC() {
    console.log("Entrando a Funcion C");
    console.log("Saliendo de Funcion C");
}
```

Aunque `funcionB` se llama antes, el mensaje `"Saliendo de Funcion B"` aparece después, porque está dentro de
un `setTimeout`.

Esto muestra una idea central: una tarea asincrónica puede terminar más tarde que otras tareas que fueron
escritas después.

## `setInterval`

`setInterval` ejecuta una función muchas veces, cada cierto intervalo de tiempo.

```js
const cronometro = setInterval(() => {
    console.log("Pasó un segundo");
}, 1000);
```

Este código muestra un mensaje cada segundo.

Sirve para:

- Relojes.
- Cronómetros.
- Banners automáticos.
- Chequeos repetidos.
- Animaciones simples.

## Crear un cronómetro

En clase se trabajó con variables para segundos, minutos y horas.

```js
let segundos = 0;
let minutos = 0;
let horas = 0;
```

Luego se incrementan los segundos dentro de un intervalo.

```js
const cronometro = setInterval(() => {
    segundos++;

    if (segundos === 60) {
        segundos = 0;
        minutos++;
    }

    if (minutos === 60) {
        minutos = 0;
        horas++;
    }

    console.log(`${horas}:${minutos}:${segundos}`);
}, 1000);
```

Cada segundo:

1. Aumenta `segundos`.
2. Si llega a `60`, vuelve a `0` y aumenta `minutos`.
3. Si `minutos` llega a `60`, vuelve a `0` y aumenta `horas`.

## Formatear números con cero adelante

Para mostrar un cronómetro de forma clara, se agregan ceros delante.

```js
let segundosStr = segundos.toString();

if (segundos < 10) {
    segundosStr = "0" + segundos;
}
```

Si `segundos` vale `5`, se muestra `"05"`.

Si `segundos` vale `15`, se muestra `"15"`.

Este mismo criterio se usa para horas y minutos.

## `clearInterval`

`clearInterval` detiene un intervalo.

```js
clearInterval(cronometro);
```

En la clase se combinó con `setTimeout`.

```js
setTimeout(() => {
    clearInterval(cronometro);
    console.log("Cronometro detenido...");
}, 10000);
```

Esto significa:

1. El cronómetro empieza a ejecutarse cada segundo.
2. Después de 10 segundos, se detiene.
3. Se muestra un mensaje en consola.

## Qué es una promesa

Una promesa representa una operación que puede terminar en el futuro.

Una promesa puede estar en tres estados:

- Pendiente: todavía no terminó.
- Resuelta: terminó correctamente.
- Rechazada: terminó con error.

Cuando usamos `fetch`, recibimos una promesa.

```js
const data = fetch("/productos.json");
console.log(data);
```

En ese momento no tenemos todavía los productos. Tenemos una promesa que representa el pedido.

## `fetch`

`fetch` permite hacer peticiones HTTP desde JavaScript.

Puede pedir datos a:

- Un archivo local del proyecto.
- Una API externa.
- Un endpoint de backend.

En la clase se usó con un archivo local:

```js
fetch("/productos.json");
```

Y con una API externa:

```js
fetch("https://ghibliapi.vercel.app/films/");
```

## Resolver promesas con `.then`

Una forma de trabajar con promesas es usar `.then`.

```js
fetch("/productos.json")
    .then((respuesta) => respuesta.json())
    .then((datos) => {
        console.log(datos);
    });
```

Paso a paso:

1. `fetch` hace la petición.
2. El primer `.then` recibe la respuesta HTTP.
3. `respuesta.json()` convierte el cuerpo de la respuesta a datos de JavaScript.
4. El segundo `.then` recibe los datos ya convertidos.

## Respuesta HTTP y datos reales

Es importante distinguir estas dos cosas:

```js
.then((respuesta) => respuesta.json())
```

`respuesta` todavía no es el array de productos. Es un objeto de respuesta HTTP.

Para obtener los productos, hay que convertir esa respuesta a JSON.

```js
respuesta.json()
```

Después sí podemos recorrer los datos.

```js
.then((datos) => {
    datos.forEach((item, index) => {
        console.log(`Producto ${index + 1}:`, item);
    });
});
```

## `try`, `catch` y `finally`

En clase se usó esta estructura:

```js
try {
    // Codigo que puede fallar
} catch (error) {
    console.error("Ups, Algo salio mal...", error);
} finally {
    console.log("Peticion finalizada.!");
}
```

`try` contiene el código principal.

`catch` se ejecuta si ocurre un error capturable.

`finally` se ejecuta al final, haya error o no.

Con promesas encadenadas, es común agregar también `.catch`.

```js
fetch("/productos.json")
    .then((respuesta) => respuesta.json())
    .then((datos) => console.log(datos))
    .catch((error) => console.error(error));
```

## Renderizar productos desde un JSON

En `products.js` se selecciona el contenedor:

```js
const cards = document.getElementById("cards");
```

En `products.html` existe:

```html
<div class="tarjetas" id="cards"></div>
```

Ese `div` funciona como contenedor para las tarjetas.

## Crear tarjetas con datos locales

La función `peticion3` pide el archivo `productos.json`.

```js
const peticion3 = () => {
    try {
        fetch("/productos.json")
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                const data = datos;

                data.forEach((item) => {
                    const card = document.createElement("div");
                    card.innerHTML = `
                        <div class="card" style="width: 18rem; height: 32rem;">
                            <img class="card-img-top" src="${item.imagen}" alt="${item.nombre}"/>
                            <div class="card-body">
                                <h5 class="card-title">${item.nombre}</h5>
                                <p class="card-text">Descripcion: ${item.descripcion}</p>
                                <p class="card-text">Precio: $${item.precio}.-</p>
                                <p class="card-text">Stock: ${item.stock} Unid.</p>
                                <a href="#" class="btn btn-primary">Comprar</a>
                            </div>
                        </div>
                    `;

                    cards.appendChild(card);
                });
            });
    } catch (error) {
        console.error("Ups, Algo salio mal...", error);
    } finally {
        setTimeout(() => {
            console.log("Peticion finalizada.!");
        }, 300);
    }
};
```

Este ejemplo integra varios temas:

- Selección del DOM.
- Petición con `fetch`.
- Conversión de respuesta a JSON.
- Recorrido con `forEach`.
- Creación de elementos.
- Uso de template strings.
- Inserción con `innerHTML`.
- Agregado al DOM con `appendChild`.

## Template strings para HTML dinámico

Las template strings usan comillas invertidas.

```js
`Precio: $${item.precio}.-`
```

Permiten mezclar texto con variables usando `${}`.

En renderizados dinámicos son muy útiles porque permiten escribir bloques HTML de varias líneas.

```js
card.innerHTML = `
    <h5>${item.nombre}</h5>
    <p>Precio: $${item.precio}</p>
`;
```

## Cuidado con `innerHTML`

`innerHTML` interpreta etiquetas HTML.

Es cómodo para crear tarjetas, pero hay que usarlo con criterio.

En este proyecto los datos vienen de `productos.json` o de una API conocida. Para prácticas de clase está
bien.

En aplicaciones reales, si el usuario puede escribir contenido que luego se inserta con `innerHTML`, puede
generar problemas de seguridad.

Cuando solo se necesita texto, conviene usar:

```js
elemento.innerText = "Texto";
```

o:

```js
elemento.textContent = "Texto";
```

## `async` y `await`

Otra forma de trabajar con promesas es usar `async` y `await`.

En `movies.js` aparece este ejemplo:

```js
async function fetchAllMovies() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        arrayAllMovies = data;
        renderMovies(arrayAllMovies);
    } catch (error) {
        console.error("Ups, Algo salio mal...", error);
    }
}
```

`async` indica que la función trabaja con asincronía.

`await` pausa la ejecución de esa función hasta que la promesa se resuelva.

## Comparación entre `.then` y `async/await`

Con `.then`:

```js
fetch("/productos.json")
    .then((respuesta) => respuesta.json())
    .then((datos) => {
        console.log(datos);
    });
```

Con `async/await`:

```js
async function pedirProductos() {
    const respuesta = await fetch("/productos.json");
    const datos = await respuesta.json();

    console.log(datos);
}
```

Ambas formas son válidas.

Para código más largo, `async/await` suele ser más legible porque se parece más al código sincrónico.

## API externa de películas

En `movies.js` se define una URL.

```js
const API_URL = "https://ghibliapi.vercel.app/films/";
```

Luego se crea un array para guardar todas las películas.

```js
let arrayAllMovies = [];
```

Cuando se reciben los datos:

```js
arrayAllMovies = data;
renderMovies(arrayAllMovies);
```

Esto permite separar dos responsabilidades:

- `fetchAllMovies` pide los datos.
- `renderMovies` muestra los datos en pantalla.

## Separar pedir datos de renderizar

Esta separación es una buena práctica.

```js
async function fetchAllMovies() {
    const res = await fetch(API_URL);
    const data = await res.json();

    renderMovies(data);
}
```

La función anterior se ocupa de obtener datos.

```js
function renderMovies(movies) {
    resultEl.innerHTML = movies.map((movie) => `
        <div class="col-md-4">
            <div class="card h-100">
                <div class="card-body d-flex flex-column">
                    <img src="${movie.image}" class="card-img-top" alt="${movie.title}"/>
                    <hr>
                    <h5 class="card-title">${movie.title}</h5>
                    <p class="card-text">${movie.director} | ${movie.release_date}</p>
                </div>
            </div>
        </div>
    `).join("");
}
```

La función `renderMovies` se ocupa de transformar datos en HTML.

## Renderizar con `map` y `join`

En `movies.js` aparece esta estructura:

```js
resultEl.innerHTML = movies.map((movie) => `
    <div class="col-md-4">
        <div class="card h-100">
            <div class="card-body d-flex flex-column">
                <img src="${movie.image}" class="card-img-top" alt="${movie.title}"/>
                <h5 class="card-title">${movie.title}</h5>
            </div>
        </div>
    </div>
`).join("");
```

`map` recorre el array de películas y devuelve un nuevo array de strings HTML.

`join("")` une todos esos strings en un solo texto.

Ese texto completo se asigna a `innerHTML`.

Sin `join("")`, el array se convertiría a string usando comas entre cada elemento.

## Diferencia entre `forEach` y `map` para renderizar

Con `forEach`, normalmente creamos elementos y los agregamos uno por uno.

```js
datos.forEach((item) => {
    const card = document.createElement("div");
    card.innerHTML = `<h5>${item.nombre}</h5>`;
    cards.appendChild(card);
});
```

Con `map`, normalmente transformamos cada dato en un string y después unimos todo.

```js
cards.innerHTML = datos.map((item) => `
    <h5>${item.nombre}</h5>
`).join("");
```

Las dos estrategias son válidas.

Para practicar DOM paso a paso, `createElement` y `appendChild` ayudan a entender mejor la estructura.

Para renderizar muchas tarjetas de forma compacta, `map` y `join` son muy prácticos.

## Bootstrap en las tarjetas

Las páginas usan Bootstrap desde CDN.

```html
<link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
    rel="stylesheet"
>
```

Por eso en las tarjetas aparecen clases como:

- `card`
- `card-body`
- `card-title`
- `card-text`
- `btn`
- `btn-primary`
- `row`
- `col-md-4`
- `g-3`

JavaScript crea la estructura y Bootstrap aporta estilos ya preparados.

## Flujo completo de datos

Cuando abrimos `products.html`, ocurre este flujo:

1. El navegador carga el HTML.
2. Se carga Bootstrap y `style.css`.
3. Se ejecuta `index.js`.
4. `index.js` crea navbar, footer y configura modo oscuro.
5. Se ejecuta `products.js`.
6. `products.js` pide `/productos.json` con `fetch`.
7. La respuesta se convierte a JSON.
8. Se recorre el array de productos.
9. Se crea una tarjeta por producto.
10. Las tarjetas se agregan al contenedor `#cards`.

Cuando abrimos `movies.html`, ocurre algo parecido:

1. Se carga el HTML.
2. Se ejecuta `index.js`.
3. Se ejecuta `movies.js`.
4. `movies.js` pide películas a una API externa.
5. Convierte la respuesta a JSON.
6. Guarda los datos en `arrayAllMovies`.
7. Llama a `renderMovies`.
8. `renderMovies` muestra tarjetas dentro de `#results`.

## Errores comunes

Un error común es intentar usar los datos antes de que termine `fetch`.

```js
const respuesta = fetch("/productos.json");
console.log(respuesta);
```

Esto no muestra el array final. Muestra una promesa.

Otro error común es olvidarse de convertir la respuesta a JSON.

```js
fetch("/productos.json")
    .then((respuesta) => {
        console.log(respuesta);
    });
```

Para obtener los datos reales:

```js
fetch("/productos.json")
    .then((respuesta) => respuesta.json())
    .then((datos) => console.log(datos));
```

Otro error común es seleccionar un contenedor que no existe en esa página.

```js
const cards = document.getElementById("cards");
```

Esto funciona en `products.html`, porque existe:

```html
<div class="tarjetas" id="cards"></div>
```

Pero no existe en `index.html`. Por eso cada script específico debe cargarse solo en la página donde se usa.

## Buenas prácticas iniciales

Al trabajar con asincronía y renderizado dinámico conviene:

- Separar funciones de pedido de datos y funciones de renderizado.
- Usar nombres claros como `fetchAllMovies`, `renderMovies` o `pedirProductos`.
- Manejar errores con `try/catch` o `.catch`.
- Convertir siempre la respuesta con `respuesta.json()` cuando esperamos JSON.
- Verificar que el contenedor exista antes de insertar contenido.
- Usar `async/await` cuando el flujo tenga varios pasos asincrónicos.
- Usar `forEach` para ejecutar acciones por cada elemento.
- Usar `map` cuando queremos transformar un array en otro array.
- Usar `join("")` cuando convertimos un array de HTML en un string final.
- No mezclar toda la lógica en una sola función si el código empieza a crecer.

## Ejemplo integrador con `async/await`

```js
const contenedorProductos = document.getElementById("cards");

async function pedirProductos() {
    try {
        const respuesta = await fetch("/productos.json");
        const productos = await respuesta.json();

        renderizarProductos(productos);
    } catch (error) {
        console.error("No se pudieron cargar los productos", error);
    }
}

function renderizarProductos(productos) {
    contenedorProductos.innerHTML = productos.map((producto) => `
        <div class="card" style="width: 18rem;">
            <img class="card-img-top" src="${producto.imagen}" alt="${producto.nombre}">
            <div class="card-body">
                <h5 class="card-title">${producto.nombre}</h5>
                <p class="card-text">${producto.descripcion}</p>
                <p class="card-text">Precio: $${producto.precio}.-</p>
                <p class="card-text">Stock: ${producto.stock} Unid.</p>
            </div>
        </div>
    `).join("");
}

pedirProductos();
```

Este ejemplo hace lo mismo que el render de productos, pero usando `async/await`.

## Resumen de la clase

Los conceptos principales de esta clase fueron:

- JavaScript puede ejecutar tareas asincrónicas.
- `setTimeout` ejecuta una función después de un tiempo.
- `setInterval` ejecuta una función repetidamente.
- `clearInterval` detiene un intervalo.
- `fetch` permite pedir datos a archivos locales o APIs externas.
- Una petición con `fetch` devuelve una promesa.
- `.then` permite encadenar pasos cuando una promesa se resuelve.
- `async/await` permite escribir código asincrónico de forma más clara.
- `try/catch/finally` ayuda a ordenar el manejo de errores.
- `respuesta.json()` convierte una respuesta HTTP en datos utilizables.
- Los datos obtenidos pueden recorrerse para crear contenido dinámico.
- `forEach` sirve para ejecutar una acción por cada elemento.
- `map` y `join` sirven para transformar arrays en HTML.
- `localStorage` permite guardar datos simples en el navegador.
- `classList.toggle` permite agregar o quitar clases CSS.

La idea más importante es que muchas aplicaciones web modernas no tienen todo el contenido escrito a mano en
el HTML. El HTML define contenedores, JavaScript pide datos y luego construye la interfaz dinámicamente.

## Autor

[Alejandro Di Stefano](https://github.com/Drako01)
