
const cards = document.getElementById('cards');

const peticion3 = () => {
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
                            <a href="#" class="btn btn-primary comprar-item"
                                data-id-producto="${item.id_producto}"
                            >Comprar</a>
                        </div>
                    </div>
                    `;

                cards.appendChild(card);
            });
        })
        .catch((error) =>
            console.error("Ups, Algo salio mal...6", error))
        .finally(() => console.log("Peticion finalizada"))

}

peticion3();


// const comprarItemBtn = document.getElementById('comprar-item');

// comprarItemBtn.addEventListener('click', () => {
//     console.log("Me hicieron click")
// })

cards.addEventListener('click', (event) => {
    if (event.target.classList.contains('comprar-item')) {
        const idProducto = event.target.dataset.idProducto;

        console.log("Me hicieron click");
        // alert("Producto agregado al Carrito, con ID: " + idProducto);

        Swal.fire({
            title: "Producto agregado al Carrito!",
            text: "con ID: " + idProducto,
            icon: "success"
        });
    }
})