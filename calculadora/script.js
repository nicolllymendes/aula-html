function somar() {

let n1 = Number(document.getElementById("n1").value);
let n2 = Number(document.getElementById("n2").value);

document.getElementById("res").innerText = n1 + n2;

}

function subtrair() {

let n1 = Number(document.getElementById("n1").value);
let n2 = Number(document.getElementById("n2").value);

document.getElementById("res").innerText = n1 - n2;

}

function multiplicar() {

let n1 = Number(document.getElementById("n1").value);
let n2 = Number(document.getElementById("n2").value);

document.getElementById("res").innerText = n1 * n2;

}

function dividir() {

let n1 = Number(document.getElementById("n1").value);
let n2 = Number(document.getElementById("n2").value);
if (n2 == 0) {

document.getElementById("res").innerText = "Erro";

} else {

document.getElementById("res").innerText = n1 / n2;

}

}