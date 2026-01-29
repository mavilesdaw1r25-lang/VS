

const boto = document.getElementById("botoAfegir");
const llista = document.getElementById("llistaEquips");
const inputEquipo = document.getElementById("nomEquip");

let equips = []; 
let partits = [];
let competicionIniciada = false;

boto.addEventListener("click", () => {
    let nom = inputEquipo.value.trim().toUpperCase();

    if (nom !== "") {
        let existeix = equips.some(e => e.nom === nom);

        if (!existeix) {
            let nouEquip = { nom: nom, punts: 0 };
            equips.push(nouEquip);

            let nuevoLi = document.createElement("li");
            nuevoLi.textContent = nouEquip.nom; 
            llista.appendChild(nuevoLi);
            
            inputEquipo.value = "";
        } else {
            alert("Aquest equip ja està a la llista!");
        }
    } else {
        alert("El nombre del equipo no puede estar vacío.");
    }
});