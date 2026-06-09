// Manejo de Dark mode
const toggleDarkMode = document.getElementById('toggle-dark-mode');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    cuerpo.classList.add('dark');
    toggleDarkMode.innerText = "Modo Claro";
} else {
    toggleDarkMode.innerText = "Modo Oscuro";
}

const darkMode = (cuerpo) => {
    cuerpo.classList.toggle('dark');
    localStorage.setItem('theme', cuerpo.classList.contains('dark') ? 'dark' : '');
}

toggleDarkMode.addEventListener('click', () => {
    darkMode(cuerpo);

    if (cuerpo.classList.contains('dark')) {
        toggleDarkMode.innerText = "Modo Claro";
    } else {
        toggleDarkMode.innerText = "Modo Oscuro";
    }
    Swal.fire({
        title: "Cambio de modo",
        text: "Se cambio el modo de pantalla",
        icon: "info",
        theme: 'auto',
        draggable: true
    });
})


const botonTest = document.getElementById('boton-test')

botonTest.classList.add('btn', 'btn-success');


botonTest.addEventListener('click', () => {
    Swal.fire({
        title: "Queres guardar los cambios?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Guardar",
        denyButtonText: `No Guardar`,
        cancelButtonText: "Cancelar"
    }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) Swal.fire("Guardado!", "El producto fue guardado con exito", "success");
        else if (result.isDenied) Swal.fire("No guardado", "El producto no fue guardado", "info");
    });
})

const toastButton = document.getElementById('toast');
const logoCoder = document.getElementById('logo-coder');


if (toastButton) {
    toastButton.addEventListener('click', () => {
        Toastify({
            text: "Me hicieron click",
            duration: 3000,

            // gravity: 'top', // Por defecto siempre es top
            gravity: 'bottom',

            // position: "right", // Por defecto siempre es right
            // position: "left",
            position: "center",
            destination: "https://apvarun.github.io/toastify-js/#",
            // destination: "/products.html",
            newWindow: true
        }).showToast();
    })
}


if (logoCoder) {
    logoCoder.addEventListener('click', () => {
        Toastify({
            text: "Me hicieron click, soy Logo Coder",
            duration: 3000,
            destination: "https://coderhouse.com",
            newWindow: true
        }).showToast();
    })
}