let listaAnimes = [];

function agregarAnime(){
let nombre = document.getElementById("nombre").value;
let genero = document.getElementById("genero").value;
let episodios = Number(document.getElementById("episodios").value);

if(nombre === "" || genero === "" || episodios === 0){
alert("Completa todos los campos");
return;
}

let anime = {nombre: nombre, genero: genero, episodios: episodios};
listaAnimes.push(anime);
renderizarLista();

// Limpiar inputs
document.getElementById("nombre").value="";
document.getElementById("genero").value="";
document.getElementById("episodios").value="";
}

function renderizarLista(){
let contenedor = document.getElementById("lista");
contenedor.innerHTML="";
let total = 0;

listaAnimes.forEach(function(anime,index){
contenedor.innerHTML += `
<div class="tarjeta">
<h3>${anime.nombre}</h3>
<p>Género: ${anime.genero}</p>
<p>Episodios: ${anime.episodios}</p>
<button class="botonEliminar" onclick="eliminarAnime(${index})">Eliminar</button>
</div>`;
total += anime.episodios;
});

document.getElementById("contador").innerText = "Episodios vistos: " + total;
}

function eliminarAnime(indice){
listaAnimes.splice(indice,1);
renderizarLista();
}

function filtrarGenero(){
let generoBuscar = document.getElementById("buscarGenero").value.toLowerCase();
let contenedor = document.getElementById("lista");
contenedor.innerHTML = "";

listaAnimes.forEach(function(anime,index){
if(anime.genero.toLowerCase().includes(generoBuscar)){
contenedor.innerHTML += `
<div class="tarjeta">
<h3>${anime.nombre}</h3>
<p>Género: ${anime.genero}</p>
<p>Episodios: ${anime.episodios}</p>
<button class="botonEliminar" onclick="eliminarAnime(${index})">Eliminar</button>
</div>`;
}
});
}