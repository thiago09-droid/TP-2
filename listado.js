
var juegos = [
  { nombre: "Minecraft", genero: "Construccion", descripcion: "Construi y sobrevivi" },
  { nombre: "Fortnite", genero: "Accion", descripcion: "Battle royale 100 jugadores" },
  { nombre: "FIFA 25", genero: "Deportes", descripcion: "Futbol de ultima generacion" },
  { nombre: "GTA V", genero: "Accion", descripcion: "Mundo abierto sin limites" },
  { nombre: "Resident Evil 4", genero: "Accion", descripcion: "Survival horror clasico" },
  { nombre: "Zelda: TotK", genero: "Aventura", descripcion: "Aventura en Hyrule" },
  { nombre: "Stardew Valley", genero: "Simulacion", descripcion: "Granja y vida rural" },
  { nombre: "Among Us", genero: "Casual", descripcion: "Encuentra al impostor" }
];

var contenedor = document.getElementById("contenedor-juegos");


function mostrarJuegos(lista) {
  contenedor.innerHTML = "";

  lista.forEach(function(juego) {
    var card = document.createElement("div");
    card.classList.add("juego-card");

    var nombre = document.createElement("h3");
    nombre.textContent = juego.nombre;

    var descripcion = document.createElement("p");
    descripcion.textContent = juego.descripcion;

    var genero = document.createElement("span");
    genero.textContent = juego.genero;

    card.appendChild(nombre);
    card.appendChild(descripcion);
    card.appendChild(genero);

    contenedor.appendChild(card);
  });
}

document.getElementById("btn-todos").addEventListener("click", function() {
  mostrarJuegos(juegos);
});


document.getElementById("btn-accion").addEventListener("click", function() {
  var soloAccion = juegos.filter(function(juego) {
    return juego.genero === "Accion";
  });
  mostrarJuegos(soloAccion);
});


mostrarJuegos(juegos);