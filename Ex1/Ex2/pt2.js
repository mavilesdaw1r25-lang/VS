function calcularPreuFinal() {
    // 1. Demanar dades a l'usuari
    let nomProducte = prompt("Introdueix el nom del producte:");
    let preuInicial = parseFloat(prompt("Introdueix el preu del producte (€):"));

    // Validem que el preu sigui un número vàlid
    if (isNaN(preuInicial) || preuInicial <= 0) {
        alert("Si us plau, introdueix un preu numèric vàlid.");
        return;
    }

    let descompte = 0;
    let percentatge = "";

    // 2. Aplicar la lògica de descomptes
    if (preuInicial > 100) {
        descompte = 0.15; // 15%
        percentatge = "15%";
    } else if (preuInicial >= 50) {
        descompte = 0.10; // 10%
        percentatge = "10%";
    } else {
        descompte = 0.05; // 5%
        percentatge = "5%";
    }

    // 3. Càlculs
    let quantitatDescomptada = preuInicial * descompte;
    let preuFinal = preuInicial - quantitatDescomptada;

    // 4. Mostrar resultats
    console.log("Producte: " + nomProducte);
    console.log("Preu inicial: " + preuInicial + "€");
    console.log("Descompte aplicat: " + percentatge);
    console.log("Preu final: " + preuFinal.toFixed(2) + "€");

    alert("Producte: " + nomProducte + "\n" +
          "Preu original: " + preuInicial + "€\n" +
          "Descompte: " + percentatge + "\n" +
          "Preu final: " + preuFinal.toFixed(2) + "€");
}

// Executar la funció
calcularPreuFinal();