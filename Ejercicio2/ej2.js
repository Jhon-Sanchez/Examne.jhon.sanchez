const numeros = [3,18,7,22,5,11,100,1,45,8];

// Creamos el bucle for creando la variable i 

for ( let i = 0 ; i< numeros.length;i++){
    let num = numeros[i];
    let mensaje = num;

    if (num%2 == 0){
        mensaje += " es par";

    }else {
        mensaje += "es impar";

    }
    if ( num >18 ) {
        mensaje += " mayor de edad";

    }
    if ( num % 5 == 0) {
        mensaje += " multiplo de 5";
    }
    console.log(mensaje);

}

// Hacemos el bucle while creando 2 variables suma y suma contador 

let suma = 0;
let suma contador = 0;

while (contador < numeros.length){
    suma += numeros[contador];
    contador ++
}
console.log("Suma total=", suma)

// Hacemos un switch para que muestre por pantalla la calificacion 

switch (nota) {
    case 0:
    case 1: 
    case 2:
    case 3:
    case 4:
        console.log("Insuficiente");
    break;

    case 5:
        console.log("Suficiente");
    break;
    case 6:
        console.log("Bien");
    break;
    case 7:
    case 8:
        console.log("Notable");
    case 9:
    case 10:
        console.log("Sobresaliente");
    break;
    default:
        console.log("Numero invalido")
    break;
}