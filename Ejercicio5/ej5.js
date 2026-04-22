const iniciar = document.getElementById("iniciar");
const reiniciar = document.getElementById("reiniciar");
const pausar = document.getElementById("pausar");
const tiempo = document.getElementById("tiempo");

let minutos = Math.floor(segundos /60);
let restoSegundos = segundos % 60 ;

function mostrarTiempo(){
if ( minutos < 10 ) {
    minutos = "0" + minutos;
}
if (restoSegundos < 10 ){
    restoSegundos = "0" + restoSegundos;
}
tiempo.textContent = minutos + " = " + restoSegundos;


if ( segundos >= 10) {
    tiempo.style.color = "red";
}else{
    tiempo.style.color = "black";
}
}
function iniciar(){
    if(intervalo == null){
        intervalo = setInterval(function(){
            segundos ++
            mostrarTiempo();
        },1000);
    }
}

function parar(){
    clearInterval(intervalo);
    intervalo == null;
}

