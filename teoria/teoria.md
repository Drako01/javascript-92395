# Teoría clase 07: DOM, creación de elementos y eventos

## Qué es el DOM

DOM significa `Document Object Model`, en español, modelo de objetos del documento.

Cuando el navegador carga un archivo HTML, no lo deja como un simple texto. El navegador interpreta ese HTML
y construye una estructura de objetos. Esa estructura representa todas las etiquetas de la página: `html`,
`head`, `body`, `main`, `h1`, `div`, `button`, `footer` y cualquier otra etiqueta que exista.

JavaScript puede usar esa estructura para leer y modificar la página mientras el usuario la está usando.

Con JavaScript podemos:

- Leer el texto de un título.
- Cambiar el contenido de un elemento.
- Crear etiquetas nuevas.
- Agregar elementos dentro de otros.
- Cambiar estilos.
- Escuchar clicks del usuario.
- Reaccionar cuando el mouse pasa por encima de un elemento.
- Cargar datos de un array dentro del HTML.

La idea más importante es esta: el DOM es el puente entre JavaScript y el HTML.

## El objeto `document`

`document` es un objeto global que representa la página actual.

```js
console.log(document);
```

Ese código muestra en consola el documento HTML completo interpretado por el navegador.

A partir de `document`, podemos buscar elementos, crear elementos y acceder a partes principales de la
página.

```js
console.log(document.title);
console.log(document.body);
```

`document.title` representa el texto de la etiqueta `<title>`.

`document.body` representa la etiqueta `<body>` completa.

## Leer el título de la página

Podemos guardar el título de la página en una variable.

```js
let titulo = document.title;

console.log(titulo);
```

Si en el HTML tenemos:

```html
<title>JavaScript</title>
```

entonces `document.title` devuelve el texto `"JavaScript"`.

También podemos modificarlo:

```js
document.title = "Clase 07 - DOM";
```

## Seleccionar elementos por etiqueta

El método `getElementsByTagName` busca elementos por nombre de etiqueta.

```js
let tituloTitle = document.getElementsByTagName("title")[0];
let tituloH1 = document.getElementsByTagName("h1")[0];
```

Este método devuelve una colección, aunque encuentre un solo elemento. Por eso usamos `[0]` para acceder al
primer resultado.

Ejemplo:

```js
const parrafos = document.getElementsByTagName("p");

console.log(parrafos[0]);
```

Si hay muchos párrafos, `parrafos[0]` es el primero, `parrafos[1]` es el segundo y así sucesivamente.

## Seleccionar elementos por id

El método `getElementById` busca un elemento por su atributo `id`.

```js
let titulo = document.getElementById("titulo");

console.log(titulo);
```

Si en el HTML existe esto:

```html
<h1 id="titulo">Comision #92395</h1>
```

JavaScript puede encontrarlo usando `"titulo"`.

Importante: el `id` debería ser único. No deberíamos tener dos elementos con el mismo `id` en el mismo HTML.

## Seleccionar elementos por clase

El método `getElementsByClassName` busca elementos por clase.

```js
const contenedores = document.getElementsByClassName("contenedor");

console.log(contenedores);
console.log(contenedores[0]);
```

Como varias etiquetas pueden tener la misma clase, este método devuelve una colección.

Si el HTML tiene cuatro contenedores:

```html
<div class="contenedor"></div>
<div class="contenedor"></div>
<div class="contenedor"></div>
<div class="contenedor"></div>
```

entonces:

- `contenedores[0]` es el primer contenedor.
- `contenedores[1]` es el segundo contenedor.
- `contenedores[2]` es el tercer contenedor.
- `contenedores[3]` es el cuarto contenedor.

## Seleccionar elementos con `querySelector`

`querySelector` permite buscar elementos usando selectores parecidos a CSS.

```js
const main = document.querySelector("#main");
const primerContenedor = document.querySelector(".contenedor");
const primerBoton = document.querySelector("button");
```

Reglas básicas:

- Para buscar por id, usamos `#`.
- Para buscar por clase, usamos `.`.
- Para buscar por etiqueta, escribimos el nombre de la etiqueta.

`querySelector` devuelve solamente el primer elemento que coincida.

## Seleccionar varios elementos con `querySelectorAll`

`querySelectorAll` también usa selectores de CSS, pero devuelve todos los elementos que coinciden.

```js
const botones = document.querySelectorAll(".button_grey");

console.log(botones[0]);
console.log(botones[1]);
```

En la clase se usó para seleccionar botones:

```js
let botonClick = document.querySelectorAll(".button_grey")[0];
let botonAgregarObjeto = document.querySelectorAll(".button_grey")[1];
```

El primer botón está en la posición `0` y el segundo en la posición `1`.

## Diferencia entre métodos de selección

| Método | Busca por | Devuelve |
| ------ | --------- | -------- |
| `getElementById` | `id` | Un elemento o `null` |
| `getElementsByClassName` | Clase | Una colección |
| `getElementsByTagName` | Etiqueta | Una colección |
| `querySelector` | Selector CSS | El primer elemento |
| `querySelectorAll` | Selector CSS | Una lista de elementos |

Para empezar:

- Si tenés un `id`, podés usar `getElementById` o `querySelector("#id")`.
- Si querés el primer elemento que coincida, podés usar `querySelector`.
- Si querés muchos elementos, podés usar `querySelectorAll`.

## Leer contenido con `innerText`

`innerText` permite leer o cambiar el texto visible de un elemento.

```js
let tituloH1 = document.getElementsByTagName("h1")[0];

console.log(tituloH1.innerText);
```

También podemos modificarlo.

```js
tituloH1.innerText = "Clase 07 - DOM";
```

Si usamos `innerText`, el navegador interpreta todo como texto. No interpreta etiquetas HTML.

```js
tituloH1.innerText = "<strong>Hola</strong>";
```

En pantalla se vería literalmente el texto `<strong>Hola</strong>`.

## Leer contenido con `innerHTML`

`innerHTML` permite leer o cambiar el contenido HTML interno de un elemento.

```js
console.log(contenedores[0].innerHTML);
```

También permite insertar etiquetas.

```js
contenedores[0].innerHTML = "<h2>Contenedor <strong>Modificado</strong></h2>";
```

En este caso, el navegador sí interpreta `<h2>` y `<strong>` como etiquetas HTML.

## Diferencia entre `innerText` e `innerHTML`

| Propiedad | Interpreta etiquetas | Uso recomendado |
| --------- | -------------------- | --------------- |
| `innerText` | No | Cambiar texto simple |
| `innerHTML` | Sí | Insertar estructura HTML |

Para principiantes, conviene usar `innerText` cuando solo queremos mostrar texto.

`innerHTML` es útil, pero hay que usarlo con cuidado. Si insertamos contenido escrito por usuarios, puede
generar problemas de seguridad. En ejercicios simples de clase no suele ser un problema, pero es importante
saberlo desde el principio.

## Crear elementos con `createElement`

`document.createElement` crea una etiqueta nueva desde JavaScript.

```js
let parrafoP = document.createElement("p");
```

Este código crea un párrafo, pero todavía no lo muestra en la página. Primero existe en memoria, dentro de
JavaScript.

Luego podemos asignarle contenido:

```js
parrafoP.innerText = "Hola desde Coder | 2026";
```

## Agregar elementos con `appendChild`

Para mostrar un elemento creado con JavaScript, tenemos que agregarlo dentro de otro elemento que ya exista en
el DOM.

```js
const footer = document.querySelector("#footer");

let parrafoP = document.createElement("p");
parrafoP.innerText = "Hola desde Coder | 2026";

footer.appendChild(parrafoP);
```

`appendChild` agrega el elemento al final del contenedor.

En este caso:

- `footer` es el contenedor padre.
- `parrafoP` es el elemento hijo.
- El párrafo queda dentro del footer.

## Crear listas desde JavaScript

Una práctica muy común es crear listas usando datos de JavaScript.

```js
const personasArray = ["Franco", "Sol", "Maria", "Gustavo", "Diego"];

function cargarPersonasAlDOM() {
    let titulo = document.getElementById("tituloPersonas");
    titulo.innerText = "Personas Cargadas";

    let personasElement = document.getElementById("personas");

    for (const persona of personasArray) {
        let li = document.createElement("li");
        li.innerText = persona;
        personasElement.appendChild(li);
    }
}

cargarPersonasAlDOM();
```

Paso a paso:

1. Se crea un array de personas.
2. Se selecciona el título donde se va a mostrar `"Personas Cargadas"`.
3. Se selecciona la lista `<ul id="personas">`.
4. Se recorre el array con `for...of`.
5. Por cada persona, se crea un `<li>`.
6. Se escribe el nombre de la persona dentro del `<li>`.
7. Se agrega el `<li>` dentro del `<ul>`.

## Recorrer arrays con `for...of`

`for...of` permite recorrer los valores de un array.

```js
const nombres = ["Ana", "Luis", "Marta"];

for (const nombre of nombres) {
    console.log(nombre);
}
```

En cada vuelta, la variable `nombre` toma un valor distinto del array.

En DOM, esto sirve para crear un elemento por cada dato.

## Cargar objetos en el DOM

Muchas veces los datos no son simples strings, sino objetos.

```js
const productos = [
    { id: 1, nombre: "Azucar", precio: 1580, stock: 1500 },
    { id: 2, nombre: "Yerba", precio: 1980, stock: 360 },
    { id: 3, nombre: "Chocolate", precio: 15080, stock: 160 },
];
```

Cada producto tiene varias propiedades. Para mostrarlo en pantalla, armamos un texto usando esas propiedades.

```js
let item = document.createElement("li");

item.textContent = `ID: ${producto.id}, Nombre: ${producto.nombre}, Precio: $${producto.precio}.-`;
```

El uso de template strings con comillas invertidas permite mezclar texto con variables de forma clara.

## Ejemplo completo con productos

```js
const cargarObjetosDelArrayAlDOM = () => {
    const arrayDeObjetos = [
        { id: 1, nombre: "Azucar", precio: 1580, stock: 1500 },
        { id: 2, nombre: "Yerba", precio: 1980, stock: 360 },
        { id: 3, nombre: "Chocolate", precio: 15080, stock: 160 },
        { id: 4, nombre: "Coca Cola", precio: 3200, stock: 290 },
        { id: 5, nombre: "Pepsi", precio: 3105, stock: 180 },
    ];

    let main = document.querySelector("#main");
    let sectionOfMain = document.createElement("section");

    let lista = document.createElement("ul");
    lista.id = "productos-id";

    arrayDeObjetos.forEach((objeto) => {
        let item = document.createElement("li");

        item.textContent =
            `ID: ${objeto.id}, Nombre: ${objeto.nombre}, ` +
            `Precio: $${objeto.precio}.-, Stock: ${objeto.stock} Unid.`;

        lista.appendChild(item);
    });

    sectionOfMain.appendChild(lista);
    main.appendChild(sectionOfMain);
};

cargarObjetosDelArrayAlDOM();
```

Este ejemplo combina varios temas:

- Función flecha.
- Array de objetos.
- Selección del `main`.
- Creación de una sección.
- Creación de una lista.
- Recorrido con `forEach`.
- Creación de elementos `<li>`.
- Uso de `textContent`.
- Inserción de elementos con `appendChild`.

## `innerText` y `textContent`

En la clase aparecen `innerText` y `textContent`.

Los dos sirven para trabajar con texto.

```js
elemento.innerText = "Hola";
elemento.textContent = "Hola";
```

Para ejercicios iniciales, ambos pueden parecer iguales. La diferencia principal es que `innerText` está más
relacionado con el texto visible en pantalla, mientras que `textContent` trabaja con el contenido de texto del
nodo.

En la práctica:

- `innerText` se usa mucho para texto visible.
- `textContent` suele ser una buena opción para asignar texto simple de forma directa.

Lo importante es no usar `innerHTML` si no necesitamos insertar etiquetas.

## Qué son los eventos

Un evento es algo que ocurre en la página.

Ejemplos de eventos:

- El usuario hace click.
- El usuario pasa el mouse por encima de un elemento.
- El usuario mueve el mouse.
- El usuario escribe en un input.
- La página termina de cargar.

JavaScript puede escuchar esos eventos y ejecutar código cuando ocurren.

## Escuchar eventos con `addEventListener`

`addEventListener` permite decirle a un elemento: cuando pase este evento, ejecutá esta función.

```js
botonClick.addEventListener("click", () => {
    console.log("Hizo click");
});
```

La estructura general es:

```js
elemento.addEventListener("evento", () => {
    // Codigo que se ejecuta cuando ocurre el evento
});
```

El primer argumento es el nombre del evento.

El segundo argumento es la función que se ejecuta cuando el evento ocurre.

## Evento `click`

El evento `click` ocurre cuando el usuario hace click sobre un elemento.

```js
let botonClick = document.querySelectorAll(".button_grey")[0];
const cuerpo = document.body;

botonClick.addEventListener("click", () => {
    cuerpo.style.backgroundColor = "blue";
    cuerpo.style.color = "white";
});
```

Cuando el usuario hace click:

1. Se ejecuta la función.
2. Cambia el color de fondo del `body`.
3. Cambia el color del texto del `body`.

## Cambiar estilos desde JavaScript

Los elementos del DOM tienen una propiedad `style`.

```js
cuerpo.style.backgroundColor = "blue";
cuerpo.style.color = "white";
```

En CSS escribiríamos:

```css
body {
    background-color: blue;
    color: white;
}
```

En JavaScript, las propiedades con guion se escriben en camelCase:

| CSS | JavaScript |
| --- | ---------- |
| `background-color` | `backgroundColor` |
| `font-size` | `fontSize` |
| `margin-top` | `marginTop` |
| `border-radius` | `borderRadius` |

Ejemplo:

```js
tituloH1.style.fontSize = "40px";
tituloH1.style.color = "red";
```

Los valores se escriben como strings.

## Evento `mouseover`

El evento `mouseover` ocurre cuando el mouse entra en un elemento.

```js
contenedores[0].addEventListener("mouseover", () => {
    let h4Cont = contenedores[0].querySelector("h4");
    h4Cont.style.color = "green";
});
```

Paso a paso:

1. Se toma el primer contenedor.
2. Se escucha el evento `mouseover`.
3. Cuando el mouse pasa por encima, se busca el `h4` dentro de ese contenedor.
4. Se cambia el color del `h4`.

La línea:

```js
let h4Cont = contenedores[0].querySelector("h4");
```

busca un `h4`, pero solamente dentro del primer contenedor. No busca en toda la página.

## Evitar repetir código

En la clase se escribió un evento para cada contenedor.

```js
contenedores[0].addEventListener("mouseover", () => {
    let h4Cont = contenedores[0].querySelector("h4");
    h4Cont.style.color = "green";
});

contenedores[1].addEventListener("mouseover", () => {
    let h4Cont = contenedores[1].querySelector("h4");
    h4Cont.style.color = "blue";
});
```

Esto está bien para practicar. Más adelante podemos reducir repetición usando funciones.

```js
const cambiarColorTitulo = (contenedor, color) => {
    const h4 = contenedor.querySelector("h4");
    h4.style.color = color;
};

contenedores[0].addEventListener("mouseover", () => {
    cambiarColorTitulo(contenedores[0], "green");
});

contenedores[1].addEventListener("mouseover", () => {
    cambiarColorTitulo(contenedores[1], "blue");
});
```

La función recibe:

- El contenedor donde tiene que buscar.
- El color que tiene que aplicar.

Así evitamos escribir la misma lógica muchas veces.

## Agregar elementos con un botón

También podemos usar eventos para agregar datos de a uno.

```js
let botonAgregarObjeto = document.querySelectorAll(".button_grey")[1];
let indiceObjeto = 0;

botonAgregarObjeto.addEventListener("click", () => {
    let listaProductos = document.querySelector("#productos-id");

    if (indiceObjeto < arrayDeObjetos.length) {
        let item = document.createElement("li");
        const objeto = arrayDeObjetos[indiceObjeto];

        item.textContent =
            `ID: ${objeto.id}, Nombre: ${objeto.nombre}, ` +
            `Precio: $${objeto.precio}.-, Stock: ${objeto.stock} Unid.`;

        listaProductos.appendChild(item);
        indiceObjeto++;
    } else {
        alert("Todos los productos ya fueron agregados.!");
    }
});
```

Este código usa una variable `indiceObjeto` para saber cuál es el próximo producto que debe agregar.

Al principio:

```js
let indiceObjeto = 0;
```

Entonces se agrega el producto en la posición `0`.

Después:

```js
indiceObjeto++;
```

El índice aumenta en `1`. En el siguiente click, se agrega el producto en la posición `1`.

## La condición antes de agregar

Esta condición evita intentar agregar un producto que no existe.

```js
if (indiceObjeto < arrayDeObjetos.length) {
    // Agregar producto
} else {
    alert("Todos los productos ya fueron agregados.!");
}
```

Si el array tiene seis productos, sus índices van de `0` a `5`.

Cuando `indiceObjeto` llega a `6`, ya no hay un producto en esa posición. Por eso usamos:

```js
indiceObjeto < arrayDeObjetos.length
```

Mientras la condición sea verdadera, se puede agregar un producto.

Cuando la condición sea falsa, mostramos un mensaje.

## Qué es `alert`

`alert` muestra una ventana simple del navegador.

```js
alert("Todos los productos ya fueron agregados.!");
```

Sirve para prácticas iniciales, pero en aplicaciones reales suele reemplazarse por mensajes dentro del HTML,
porque los `alert` interrumpen la navegación del usuario.

## Diferencia entre cargar todo y cargar de a uno

En la clase aparecen dos formas de cargar productos.

Primera forma: cargar todo el array junto.

```js
arrayDeObjetos.forEach((objeto) => {
    let item = document.createElement("li");
    item.textContent = objeto.nombre;
    lista.appendChild(item);
});
```

Segunda forma: cargar un elemento por cada click.

```js
botonAgregarObjeto.addEventListener("click", () => {
    const objeto = arrayDeObjetos[indiceObjeto];
    indiceObjeto++;
});
```

La primera forma sirve cuando queremos mostrar toda la información al iniciar la página.

La segunda forma sirve cuando queremos que el usuario controle cuándo aparece un nuevo dato.

## Buenas prácticas iniciales

Al trabajar con DOM, conviene seguir estas ideas:

- Seleccionar elementos una sola vez cuando sea posible.
- Usar nombres claros para las variables.
- Crear funciones para tareas repetidas.
- Usar `innerText` o `textContent` cuando solo se agrega texto.
- Usar `innerHTML` solamente cuando necesitamos insertar etiquetas.
- Verificar que un elemento exista antes de modificarlo.
- Separar la creación de elementos de los eventos cuando el código empieza a crecer.
- Probar seguido en la consola del navegador.

## Errores comunes

Un error común es olvidarse de acceder a una posición cuando usamos métodos que devuelven colecciones.

```js
const botones = document.querySelectorAll(".button_grey");

botones.addEventListener("click", () => {
    console.log("Click");
});
```

Esto está mal porque `botones` es una lista, no un botón individual.

Una forma correcta sería:

```js
const botones = document.querySelectorAll(".button_grey");

botones[0].addEventListener("click", () => {
    console.log("Click");
});
```

Otro error común es seleccionar un elemento antes de que exista en el HTML. En este proyecto, el script se
carga al final del `body`, por eso JavaScript puede encontrar los elementos.

```html
<script src="assets/js/index.js"></script>
```

Si el script estuviera en el `head`, habría que esperar a que el DOM cargue antes de seleccionar elementos.

## Ejemplo integrador comentado

```js
const productos = [
    { id: 1, nombre: "Azucar", precio: 1580, stock: 1500 },
    { id: 2, nombre: "Yerba", precio: 1980, stock: 360 },
    { id: 3, nombre: "Chocolate", precio: 15080, stock: 160 },
];

const main = document.querySelector("#main");

const section = document.createElement("section");
const titulo = document.createElement("h2");
const lista = document.createElement("ul");

titulo.innerText = "Productos";
lista.id = "productos-id";

productos.forEach((producto) => {
    const item = document.createElement("li");

    item.textContent =
        `ID: ${producto.id}, Nombre: ${producto.nombre}, ` +
        `Precio: $${producto.precio}.-, Stock: ${producto.stock} Unid.`;

    lista.appendChild(item);
});

section.appendChild(titulo);
section.appendChild(lista);
main.appendChild(section);
```

Este ejemplo crea toda una sección desde JavaScript:

1. Selecciona el `main`.
2. Crea una sección.
3. Crea un título.
4. Crea una lista.
5. Recorre productos.
6. Crea un item por cada producto.
7. Agrega cada item a la lista.
8. Agrega la lista a la sección.
9. Agrega la sección al `main`.

## Resumen de la clase

En esta clase se practicó cómo usar JavaScript para modificar una página HTML.

Los conceptos principales fueron:

- El DOM representa el HTML como objetos.
- `document` permite acceder a la página.
- Podemos seleccionar elementos por etiqueta, clase, id o selector CSS.
- `innerText`, `textContent` e `innerHTML` permiten leer y modificar contenido.
- `createElement` crea elementos nuevos.
- `appendChild` agrega elementos dentro de otros.
- Los arrays se pueden recorrer para cargar datos en pantalla.
- Los objetos se pueden transformar en texto visible para el usuario.
- `addEventListener` permite reaccionar a eventos.
- Los eventos `click` y `mouseover` permiten crear interacción.
- La propiedad `style` permite cambiar estilos desde JavaScript.

La idea más importante es que JavaScript no sirve solamente para hacer cálculos. También sirve para construir
interfaces, responder a acciones del usuario y mostrar información dinámica en una página web.

## Autor

[Alejandro Di Stefano](https://github.com/Drako01)
