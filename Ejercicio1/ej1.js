const form = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    const imc = peso / (altura * altura);
    const imcRedondeado = imc.toFixed(2);

    let clasificacion = "";
    let claseCSS = "";

    if (imc < 18.5) {
        clasificacion = "Bajo peso";
        claseCSS = "bajo";
    } else if (imc < 25) {
        clasificacion = "Normal";
        claseCSS = "normal";
    } else if (imc < 30) {
        clasificacion = "Sobrepeso";
        claseCSS = "sobrepeso";
    } else {
        clasificacion = "Obesidad";
        claseCSS = "obesidad";
    }

    resultado.innerHTML = `
        <p>Tu IMC es: <strong>${imcRedondeado}</strong></p>
        <p class="${claseCSS}">Clasificación: ${clasificacion}</p>
    `;
});
