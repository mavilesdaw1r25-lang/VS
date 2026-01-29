let llibres = ["1984", "Dune", "El Quixot", "It", "Fundació"];
console.log("Taula original:", llibres);

let modificada = llibres.slice();
modificada.push("EL Hobbit");
modificada.splice(modificada.indexOf("It"), 1);
modificada.splice(modificada.indexOf("Dune"), 1);
console.log("Taula modificada:", modificada);
