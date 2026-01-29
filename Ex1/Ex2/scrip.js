// 1. Comprovar si un caràcter és un número (0-9) utilitzant ASCII
function esNumero(car) {
    let codi = car.charCodeAt(0);
    return codi >= 48 && codi <= 57;
}

// 2. Comprovar si un caràcter és una majúscula (A-Z) utilitzant ASCII
function esMajuscula(car) {
    let codi = car.charCodeAt(0);
    return codi >= 65 && codi <= 90; // 90 és la 'Z'
}

// 3. Funció principal per validar la contrasenya
function validarContrasenya(contrasenya) {
    let teMajuscula = false;
    let teNumero = false;
    let errors = [];

    // Validació de longitud
    if (contrasenya.length < 8) {
        errors.push("- Almenys 8 caràcters.");
    }

    // Recorrem la contrasenya caràcter per caràcter
    for (let i = 0; i < contrasenya.length; i++) {
        let lletra = contrasenya[i];
        
        if (esMajuscula(lletra)) teMajuscula = true;
        if (esNumero(lletra)) teNumero = true;
    }

    // Comprovem si falten els requisits de contingut
    if (!teMajuscula) errors.push("- Almenys una lletra majúscula.");
    if (!teNumero) errors.push("- Almenys un número.");

    // Resultat final
    if (errors.length === 0) {
        alert("✅ Contrasenya segura!");
    } else {
        alert("La contrasenya no és vàlida. Falta:\n" + errors.join("\n"));
    }
}

// --- Execució del programa ---
let passwordUsuari = prompt("Introdueix la teva contrasenya:");
if (passwordUsuari !== null) {
    validarContrasenya(passwordUsuari);
}