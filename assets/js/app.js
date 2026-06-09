const D = document;
let titulo = D.getElementsByTagName('title')[0];
let h1Title = D.getElementById('titulo').innerText;

titulo.innerText = h1Title;
const cuerpo = D.body;
const footer = D.querySelector('#footer');
let parrafoFooter = "Hola desde Coder | 2026 | CoderHouse - Todos los derechos reservados";
let parrafo = D.createElement('p');
parrafo.innerText = parrafoFooter;
footer.appendChild(parrafo);

const cabecera = D.getElementById('header');
const navegacion = D.createElement('div');
const nav = D.createElement('nav');
const ul = D.createElement('ul');

cabecera.appendChild(navegacion);
navegacion.appendChild(nav);
nav.appendChild(ul);
navegacion.className = 'navbar';
const links = ["Index", "Movies", "Products", "Contact"];
const liImagen = D.createElement('li');
const img = D.createElement('img');
const origen = D.createElement('a');

origen.href = '/';
origen.appendChild(img);
img.src = '/assets/img/logo.png';
img.alt = "CoderHouse";

liImagen.appendChild(origen);
ul.appendChild(liImagen);

for (const link of links) {
    const li = D.createElement('li');
    li.innerHTML = `<a href=${link.toLowerCase()}.html >
        ${link}
    </a>`
    ul.appendChild(li)
};

cabecera.style.backgroundColor = '#c2c2c2';
