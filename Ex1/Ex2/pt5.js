let notes = [4,7,9,3,6,8,2];
let numElements = 2;
let aprovats = notes.filter(note => note >= 5);
let nosuspenssos = notes.filter(note => note >= 5);
notes.forEach(nota => console.log(nota));
console.log("Notes aprovats: ",aprovats);
console.log("Taula notes, sense suspenssos: ", nosuspenssos);