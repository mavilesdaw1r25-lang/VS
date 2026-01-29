document.getElementById("neteja").addEventListener("click", () => {
  let fetes = document.getElementsByClassName("fet");

  for (let i = 0; i < fetes.length; i++) {
    fetes[i].remove();
  }
});
