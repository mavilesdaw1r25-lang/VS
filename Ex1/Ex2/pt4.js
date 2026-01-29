let llista= ["Pa", "Llet", "Ous"]
llista.unshift("Aigua", "Suc")
let pos= llista.indexOf("Ous")
let eliminat = llista.splice(pos,5)
console.log("Llista inicial: ", llista)
llista.forEach(llistas => console.log(llistas) )
