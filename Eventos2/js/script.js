//Exercício1
function mudarCor(){
    const btn = document.getElementById("btn");
    btn.addEventListener("click",() => {
    fundo = document.body;
    fundo.style.backgroundColor = fundo.style.backgroundColor === "pink" ? "beige" : "pink";
    });
}
//Exercício2
const form = document.getElementById("formulario");

form.addEventListener("submit", (e) => {

    const value1 = parseInt(document.getElementById("value1").value);
    const value2 = parseInt(document.getElementById("value2").value);

    const resultado = value1 + value2;

    alert("Resultado: " + resultado);
});
