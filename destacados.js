
var juegos = [
  { nombre: "Minecraft", descripcion: "Construi y sobrevivi" },
  { nombre: "Fortnite", descripcion: "Battle royale 100 jugadores" },
  { nombre: "FIFA 25", descripcion: "Futbol de ultima generacion" },
  { nombre: "GTA V", descripcion: "Mundo abierto sin limites" },
  { nombre: "Resident Evil 4", descripcion: "Survival horror clasico" },
  { nombre: "Zelda: TotK", descripcion: "Aventura en Hyrule" }
];

var contenedor = document.getElementById("contenedor");
var contador = document.getElementById("contador");


function actualizarContador() {
  var seleccionadas = document.querySelectorAll(".tarjeta.seleccionada");
  var cantidad = seleccionadas.length;

  if (cantidad === 0) {
    contador.textContent = "Ningun juego seleccionado.";
  } else if (cantidad === 1) {
    contador.textContent = "1 juego seleccionado.";
  } else {
    contador.textContent = cantidad + " juegos seleccionados.";
  }
}


juegos.forEach(function(juego) {
  var tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  var nombre = document.createElement("h3");
  nombre.textContent = juego.nombre;

  var descripcion = document.createElement("p");
  descripcion.textContent = juego.descripcion;

  tarjeta.appendChild(nombre);
  tarjeta.appendChild(descripcion);

  
  tarjeta.addEventListener("click", function() {
    tarjeta.classList.toggle("seleccionada");
    actualizarContador();
  });

  contenedor.appendChild(tarjeta);
});