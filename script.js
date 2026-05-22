let apagadas = 0;

// cria áudio antecipadamente
const audioLiberado = new Audio();
audioLiberado.play().then(() => {
  audioLiberado.pause();
}).catch(() => {});

document.querySelectorAll(".chama").forEach((chama) => {

  chama.addEventListener("click", () => {

    if (!chama.classList.contains("apagando")) {
      chama.classList.add("apagando");
      apagadas++;
    }

    // última vela
    if (apagadas === 5) {

      // libera autoplay
      sessionStorage.setItem("audioLiberado", "true");

      setTimeout(() => {
        window.location.href = "pagina2.html";
      }, 800);
    }
  });

});
