
let nomClient;
do {
    nomClient = prompt("Introdueix el nom del client:");
    if (nomClient !== null) nomClient = nomClient.trim();
} while (nomClient === null || nomClient === "");


let reserves = [];
let resposta = prompt("Vols fer una reserva? (si/no)");
if (resposta !== null) resposta = resposta.trim().toLowerCase();

while (resposta === "si") {
   
    let pelicula;
    do {
        pelicula = prompt("Introdueix el nom de la pel·lícula:");
        if (pelicula !== null) pelicula = pelicula.trim();
    } while (pelicula === null || pelicula === "");

   
    let persones;
    do {
        const entrada = prompt("Nombre de persones (enter > 0):");
        if (entrada === null) {
            persones = NaN; 
        } else {
            const num = Number(entrada.trim());
            persones = Number.isInteger(num) ? num : NaN;
        }
    } while (isNaN(persones) || persones <= 0);

    
    reserves.push({ pelicula: pelicula, persones: persones });

  
    resposta = prompt("Vols afegir una altra reserva? (si/no)");
    if (resposta !== null) resposta = resposta.trim().toLowerCase();
    else break; 
}


const PREU_ENTRADA = 8; 
let totalPersones = 0;
for (const r of reserves) totalPersones += r.persones;
const importTotal = totalPersones * PREU_ENTRADA;


console.log("- Resumen de la reserva --");
console.log("Nombre del cliente: " + nomClient);
if (reserves.length === 0) {
    console.log("No se han hecho reservas.");
}else {
    console.log("Reservas:");
    reserves.forEach((r, i) => {
        console.log((i + 1) + ". Película: " + r.pelicula + " — Personas: " + r.persones);
    });
}
console.log("Total de entradas: " + totalPersones);
console.log("Importe total a pagar: " + importTotal + " euros");