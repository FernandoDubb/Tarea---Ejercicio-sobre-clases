const { Pelicula } = require('./models/Pelicula')

let pelicula1 = new Pelicula(1, "Avengers: Endgame", "Anthony y Joe Russo", 2019, "Acción")
let pelicula2 = new Pelicula(2, "Toy Story", "John Lasseter", 1995, "Animación")
let pelicula3 = new Pelicula(3, "Fast & Furious 7", "James Wan", 2015, "Acción")
let pelicula4 = new Pelicula(4, "The Lion King", "Roger Allers", 1994, "Animación")

let peliculas = [pelicula1, pelicula2, pelicula3]

console.log("===== LISTA INICIAL =====")
console.log(peliculas)

console.log("\n===== CREATE =====")
peliculas.push(pelicula4)
console.log("Película agregada correctamente")
console.log(peliculas)

console.log("\n===== READ =====")

console.log("Mostrar todas las películas:")
peliculas.forEach(p => {
    console.log(`ID: ${p.id} | Título: ${p.titulo}`)
})

console.log("\nBuscar película con ID = 2")
const encontrada = peliculas.find(p => p.id === 2)

if (encontrada) {
    console.log("Película encontrada:")
    console.log(encontrada)
} else {
    console.log("No se encontró la película")
}

console.log("\n===== UPDATE =====")

const peliculaModificar = peliculas.find(p => p.id === 3)

if (peliculaModificar) {
    peliculaModificar.titulo = "Fast & Furious 7 - Edición Extendida"
    console.log("Película actualizada:")
    console.log(peliculaModificar)
}

console.log("\n===== DELETE =====")

peliculas = peliculas.filter(p => p.id !== 1)
console.log("Película con ID 1 eliminada")
console.log(peliculas)
