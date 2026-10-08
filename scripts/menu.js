const menu = document.querySelector(".cabeçalho__menu");
const toggle = menu?.querySelector(".cabeçalho__menu__toggle");
const links = menu?.querySelectorAll(".cabeçalho__navegação__lista__item__link");

if (menu && toggle) {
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
      menu.open = false;
      atualizarEstado();
    });
  });

  atualizarEstado();
}
