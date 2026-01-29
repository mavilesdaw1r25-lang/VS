let intents = 0;
let maxIntents = 10;
let haGuanyat = false;

let numeroSecreto = Math.floor(Math.random() * 100) + 1;

while (intents < maxIntents && !haGuanyat) {
  let entrada = prompt(`Intent ${intents + 1} de ${maxIntents}: Introdueix un número entre 1 i 100:`);
  
  if (entrada === null) {
    alert('Joc cancel·lat.');
    break;
  }
  
  let numeroUsuari = parseInt(entrada.trim(), 10);
  
  if (isNaN(numeroUsuari) || numeroUsuari < 1 || numeroUsuari > 100) {
    alert('Si us plau, introdueix un número vàlid entre 1 i 100.');
    continue;
  }
  
  intents++;
  
  if (numeroUsuari === numeroSecreto) {
    haGuanyat = true;
    alert(`🎉 Enhorabona! Has endevinat el número secret: ${numeroSecreto}`);
  } else if (numeroUsuari < numeroSecreto) {
    alert('El número secret és més alt. Torna-ho a intentar!');
  } else {
    alert('El número secret és més baix. Torna-ho a intentar!');
  }
}

// 2. SUGERENCIA: Añadir un mensaje si el usuario pierde tras agotar los intentos
if (!haGuanyat && intents === maxIntents) {
  alert(`Has esgotat els teus intents. El número era el ${numeroSecreto}.`);
}