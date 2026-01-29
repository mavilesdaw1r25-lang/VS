
let llista = document.getElementById("llista");
document.getElementById("afegir").addEventListener("click", () => {
    let nouItem = document.getElementById("nouItem").value;
    let elementLlista = document.createElement("li");
    elementLlista.textContent = nouItem;
    llista.appendChild(elementLlista);
    document.getElementById("nouItem").value = "";
}
);

document.getElementById("netejar").addEventListener("click", () => {
    while (llista.firstChild) {
        llista.removeChild(llista.firstChild);
    }
}); 
let items = document.querySelectorAll("#llista li");    
items.forEach(item => {
    item.addEventListener("click", () => {
        item.remove();
    });
});