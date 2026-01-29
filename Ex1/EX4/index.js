function afegirParagraf() {
    const p = document.createElement("p");
    p.textContent = "Paràgraf afegit dinàmicament";
    document.getElementById("contenidor").append(p);
}

function modificarText() {
    let paragraf = document.querySelector("#textModificable");
    if (paragraf.textContent == "Text modificat!") {
        paragraf.textContent = "Text original";
    }
    else { paragraf.textContent = "Text modificat!"; }
}

function canviarClasse() {
    document.querySelector("#textModificable").classList.toggle("resaltat");
}

function eliminarElement(boto) {
    boto.parentElement.remove();
}

/* 🔹 Connexió d’esdeveniments */

// Creació
document.querySelector("#btnAfegirParagraf")
    .addEventListener("click", afegirParagraf);

// Modificació
document.querySelector("#btnModificarText")
    .addEventListener("click", modificarText);

document.querySelector("#btnCanviarClasse")
    .addEventListener("click", canviarClasse);

// Eliminació 
document.querySelectorAll(".btnEliminar")
    .forEach(boto => {
        boto.addEventListener("click", () => eliminarElement(boto));
    });
