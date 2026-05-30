
var meriendas = [
  "Pizza",
  "Jugo de manzana",
  "Pochoclo",
  "Sandwich de jamon y queso",
  "Galletitas",
  "Mate con medialunas"
];

var lista = document.getElementById("lista-meriendas");


meriendas.forEach(function(merienda) {
  var div = document.createElement("div");
  div.classList.add("item");
  div.textContent = merienda;
  lista.appendChild(div);
});

document.getElementById("btn-contar").addEventListener("click", function() {
  var resultado = document.getElementById("resultado");
  resultado.textContent = "Hay " + meriendas.length + " meriendas en total.";
});