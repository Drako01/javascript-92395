const API_URL = "https://ghibliapi.vercel.app/films/";
const resultEl = document.getElementById('results');

let arrayAllMovies = [];

async function fetchAllMovies() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        arrayAllMovies = data;
        //console.log(arrayAllMovies);
        renderMovies(arrayAllMovies)
    } catch (error) {
        console.error("Ups, Algo salio mal...", error);
    } 
}


function renderMovies(movies) {
    resultEl.innerHTML = movies.map(movie => `
        <div class="col-md-4">
            <div class="card h-100">
                <div class="card-body d-flex flex-column">
                    <img src="${movie.image}" class="card-img-top" alt="${movie.title}"/>
                    <hr>
                    <h5 class="card-title">${movie.title}</h5>
                    <p class="card-text">🎬 ${movie.director} | 📆 ${movie.release_date}</p>
                    <div class="mt-auto">
                        <button class="btn btn-outline-details">Detalles</button>
                        <button class="btn btn-outline-danger">❤️</button>
                    </div>
                </div>
            </div>
        </div>        
        `).join('');
}

fetchAllMovies()