// console.log('1ra tarea');
// console.log('2da tarea');
// console.log('3ra tarea');

// console.log('Inicio de Programa');

// function funcionA(){
//     console.log('Entrando a Funcion A');
//     funcionB();
//     console.log('Saliendo de Funcion A');
// }

// function funcionB(){
//     console.log('Entrando a Funcion B');
//     setTimeout(() => {
//         console.log('Saliendo de Funcion B');
//     }, 300); // 300 Milisegundos 
// }

// function funcionC(){
//     console.log('Entrando a Funcion C');
//     console.log('Saliendo de Funcion C');
// };


// funcionA();
// setTimeout(() => {
//     funcionC();
// }, 500);


// setTimeout(() => {
//     console.log('Finalizando programa...');
// }, 600);


// SetInterval

// let segundos = 0;
// let minutos = 0;
// let horas = 0;


// const cronometro = setInterval(() => {
//     segundos++;

//     if (segundos === 60) {
//         segundos = 0;
//         minutos++;
//     }

//     if (minutos === 60) {
//         minutos = 0;
//         horas++;
//     }

//     if (horas === 24) {
//         horas = 0;
//         minutos = 0;
//         segundos = 0;
//     }

//     let horasStr = horas.toString();
//     if(horas < 10) {
//         horasStr = '0' + horas;
//     }

//     let minutosStr = minutos.toString();
//     if(minutos < 10) {
//         minutosStr = '0' + minutos;
//     }

//     let segundosStr = segundos.toString();
//     if(segundos < 10) {
//         segundosStr = '0' + segundos;
//     }

//     console.log(`${horasStr}:${minutosStr}:${segundosStr}`)
// }, 1000) // 1000 Milisegundo = 1 Segundo

// // cronometro();

// setTimeout(() => {
//     clearInterval(cronometro);
//     console.log('Cronometro detenido...');
// }, 10000);


// Promesas

// const peticion = () => {
//     try{
//         const data = fetch('/productos.json');
//         console.log(data);
//     } catch (error) {
//         console.error("Ups, Algo salio mal...", error);
//     } finally {
//         console.log('Peticion finalizada.!');
//     }
// }

// peticion();


const peticion2 = () => {
    try {
        fetch('/productos.json')
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                // console.log(datos);
                datos.forEach((item, index) => {
                    console.log(`Producto ${index + 1}: `, item);
                });
            })
    } catch (error) {
        console.error("Ups, Algo salio mal...", error);
    } finally {
        setTimeout(() => {
            console.log('Peticion finalizada.!');
        }, 300)
    }
}

// peticion2();

const cards = document.getElementById('cards');

const peticion3 = () => {
    try {
        fetch('/productos.json')
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                const data = datos;
                data.forEach((item, index) => {
                    const card = document.createElement('div');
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
            })
    } catch (error) {
        console.error("Ups, Algo salio mal...6", error);
    } finally {
        setTimeout(() => {
            console.log('Peticion finalizada.!');
        }, 300)
    }
}

peticion3();

