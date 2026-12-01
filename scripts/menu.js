const menu = document.querySelector(".cabeçalho__menu");
const toggle = menu?.querySelector(".cabeçalho__menu__toggle");
const links = menu?.querySelectorAll(
  ".cabeçalho__navegação__lista__item__link",
);

if (menu && toggle) {
  const larguraDesktop = 1024;
  let ehDesktop = window.innerWidth >= larguraDesktop;

  const atualizarEstado = () => {
    toggle.setAttribute("aria-expanded", String(menu.open));
  };

  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    menu.open = !menu.open;
    atualizarEstado();
  });

  links?.forEach((link) => {
    link.addEventListener("click", () => {
      if (!ehDesktop) {
        menu.open = false;
        atualizarEstado();
      }
    });
  });

  // quando a tela muda entre celular e computador, abre ou fecha o menu
  window.addEventListener("resize", () => {
    const agoraEhDesktop = window.innerWidth >= larguraDesktop;
    if (agoraEhDesktop !== ehDesktop) {
      ehDesktop = agoraEhDesktop;
      menu.open = ehDesktop;
      atualizarEstado();
    }
  });

  menu.open = ehDesktop;
  atualizarEstado();
}
