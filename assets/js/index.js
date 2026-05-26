// Clase 07
// console.log(document);

let titulo = document.title;
let tituloTitle = document.getElementsByTagName('title')[0];

let tituloH1 = document.getElementsByTagName('H1')[0];
const titulos = ["Titulo 1", "Titulo 2", "Titulo 3"];
// console.log(titulo);
// console.log(tituloTitle.innerText);

tituloTitle.innerText = tituloH1.innerText;
// tituloTitle.innerText = titulos[2];


// console.log(typeof titulos[1])

// console.log(typeof tituloH1);

// console.log(titulos[1])

// tituloH1.innerText = titulos[1];
// console.log(tituloH1);

// tituloH1.innerText = titulos[1];

const cuerpo = document.body;
// console.log(cuerpo);


const contenedores = document.getElementsByClassName('contenedor');
console.log(contenedores[0].innerText);
console.log(contenedores[0].innerHTML);

// contenedores[0].innerHTML = "<h2>Contenedor <strong>Modificado</strong> 2</h2>";

const personasArray = ["Franco", "Sol", "Maria", "Gustavo", "Diego", "Blas", "Nuevo", "Hola"];

function cargarPersonasAlDOM() {
    let titulo = document.getElementById('tituloPersonas');
    titulo.innerText = "Personas Cargadas";
    let personasElement = document.getElementById('personas');
    for (const persona of personasArray) {
        let li = document.createElement('li'); // Creamos un li por cada persona
        li.innerHTML = persona; // Asignamos dinamicamente cada persona del Array
        personasElement.appendChild(li); // Agregamos un li al UL por cada elemento del Array
    }
}

cargarPersonasAlDOM();

/// -------------------------------------------------

const cargarObjetosDelArrayAlDOM = () => {
    const arrayDeObjetos = [
        {
            id: 1,
            nombre: "Azucar",
            precio: 1580,
            stock: 1500
        },
        {
            id: 2,
            nombre: "Yerba",
            precio: 1980,
            stock: 360
        }, {
            id: 3,
            nombre: "Chocolate",
            precio: 15080,
            stock: 160
        }, {
            id: 4,
            nombre: "Coca Cola",
            precio: 3200,
            stock: 290
        }, {
            id: 5,
            nombre: "Pepsi",
            precio: 3105,
            stock: 180
        }
    ];

    let main = document.querySelector('#main');
    let sectionOfMain = document.createElement('section');

    let lista = document.createElement('ul');
    lista.id = "productos-id";

    arrayDeObjetos.forEach(objeto => {
        let item = document.createElement('li');
        item.textContent = `ID: ${objeto.id}, Nombre: ${objeto.nombre}, Precio: $${objeto.precio}.-, Stock: ${objeto.stock} Unid.`;
        lista.appendChild(item);
    });

    sectionOfMain.appendChild(lista);
    main.appendChild(sectionOfMain);
}

cargarObjetosDelArrayAlDOM();

// Eventos

let botonClick = document.querySelectorAll('.button_grey')[0];
console.log(botonClick);
console.log(botonClick.innerText);

botonClick.addEventListener('click', () => {
    // console.log("Hizo Click");
    cuerpo.style.backgroundColor = 'blue';
    cuerpo.style.color = "white";
});

contenedores[0].addEventListener('mouseover', () => {
    let h4Cont = contenedores[0].querySelector('h4');
    h4Cont.style.color = "green";
})

contenedores[1].addEventListener('mouseover', () => {
    let h4Cont = contenedores[1].querySelector('h4');
    h4Cont.style.color = "blue";
})

contenedores[2].addEventListener('mouseover', () => {
    let h4Cont = contenedores[2].querySelector('h4');
    h4Cont.style.color = "red";
})

contenedores[3].addEventListener('mouseover', () => {
    let h4Cont = contenedores[3].querySelector('h4');
    h4Cont.style.color = "yellow";
})


const arrayDeObjetos = [
    {
        id: 5,
        nombre: "Azucar Negra",
        precio: 1580,
        stock: 1500
    },
    {
        id: 6,
        nombre: "Yerba Saborizada",
        precio: 1980,
        stock: 360
    }, {
        id: 7,
        nombre: "Chocolate Blanco",
        precio: 15080,
        stock: 160
    }, {
        id: 8,
        nombre: "Coca Cola Zero",
        precio: 3200,
        stock: 290
    }, {
        id: 9,
        nombre: "Pepsi Cero",
        precio: 3105,
        stock: 180
    }, {
        id: 10,
        nombre: "Pepsi Black",
        precio: 3105,
        stock: 180
    }
];


let botonAgregarObjeto = document.querySelectorAll('.button_grey')[1];


let indiceObjeto = 0;

botonAgregarObjeto.addEventListener('click', () => {
    let listaProductos = document.querySelector('#productos-id');

    if(indiceObjeto < arrayDeObjetos.length) {
        let item = document.createElement('li');
        const objeto = arrayDeObjetos[indiceObjeto];

        item.textContent = `ID: ${objeto.id}, Nombre: ${objeto.nombre}, Precio: $${objeto.precio}.-, Stock: ${objeto.stock} Unid.`;
        
        listaProductos.appendChild(item);

        indiceObjeto++;

    } else {
        alert("Todos los productos ya fueron agregados.!");
    }

});


const footer = document.querySelector('#footer');

let parrafoFooter = "Hola desde Coder | 2026";
let parrafoP = document.createElement('p');

parrafoP.innerText = parrafoFooter;

footer.appendChild(parrafoP);