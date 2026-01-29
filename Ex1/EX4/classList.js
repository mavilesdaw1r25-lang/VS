const caixa = document.querySelector("#caixa");
// 1️ Afegir una classe nova
function afegirClasse() {
    caixa.classList.add("resaltat");
}

// 2️ Eliminar una classe existent
function eliminarClasse() {
    caixa.classList.remove("resaltat");
}

// 3 Alternar una classe (afegir si no hi és, eliminar si hi és)
function alternarClasse() {
    caixa.classList.toggle("borde");
}

// 4️ Comprovar si una classe existeix
function comprovarClasse() {
    if (caixa.classList.contains("resaltat")) {
        alert("L'element té la classe 'resaltat'.");
    } else {
        alert("L'element NO té la classe 'resaltat'.");
    }
}

// 5️ Substituir una classe per una altra
function substituirClasse() {
    caixa.classList.replace("resaltat", "majúscules");
}

// 6️ Mostrar totes les classes de l’element
function mostrarClasses() {
    alert("Classes actuals: " + caixa.classList.value);
}

/* 🔹 Connexió d’esdeveniments  */

document.querySelector("#btnAfegir")
    .addEventListener("click", afegirClasse);

document.querySelector("#btnEliminar")
    .addEventListener("click", eliminarClasse);

document.querySelector("#btnAlternar")
    .addEventListener("click", alternarClasse);

document.querySelector("#btnComprovar")
    .addEventListener("click", comprovarClasse);

document.querySelector("#btnSubstituir")
    .addEventListener("click", substituirClasse);

document.querySelector("#btnMostrar")
    .addEventListener("click", mostrarClasses);
