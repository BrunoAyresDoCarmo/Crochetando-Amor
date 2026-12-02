const carrosseis = document.querySelectorAll(".colecao__carrossel");

carrosseis.forEach((carrossel) => {
  const container = carrossel.querySelector(".colecao__container");
  const botaoAnterior = carrossel.querySelector(".colecao__botao--anterior");
  const botaoProximo = carrossel.querySelector(".colecao__botao--proximo");

  const calcularPasso = () => {
    const bolsa = container.firstElementChild;
    const espaco = parseFloat(getComputedStyle(container).columnGap) || 0;
    return bolsa.offsetWidth + espaco;
  };

  botaoProximo.addEventListener("click", () => {
    const fim = container.scrollWidth - container.clientWidth;

    if (container.scrollLeft >= fim - 10) {
      container.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      container.scrollBy({ left: calcularPasso(), behavior: "smooth" });
    }
  });

  botaoAnterior.addEventListener("click", () => {
    const fim = container.scrollWidth - container.clientWidth;

    if (container.scrollLeft <= 10) {
      container.scrollTo({ left: fim, behavior: "smooth" });
    } else {
      container.scrollBy({ left: -calcularPasso(), behavior: "smooth" });
    }
  });

  let arrastando = false;
  let inicioX = 0;
  let scrollInicial = 0;

  container.addEventListener("pointerdown", (evento) => {
    if (evento.pointerType !== "mouse") return;
    arrastando = true;
    inicioX = evento.clientX;
    scrollInicial = container.scrollLeft;
    container.classList.add("arrastando");
    container.setPointerCapture(evento.pointerId);
  });

  container.addEventListener("pointermove", (evento) => {
    if (!arrastando) return;
    container.scrollLeft = scrollInicial - (evento.clientX - inicioX);
  });

  const soltar = () => {
    arrastando = false;
    container.classList.remove("arrastando");
  };

  container.addEventListener("pointerup", soltar);
  container.addEventListener("pointercancel", soltar);
});
