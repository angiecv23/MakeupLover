function toggleTheme() {
  const body = document.body;

  if (body.getAttribute("data-theme") === "dark") {
    body.removeAttribute("data-theme");
  } else {
    body.setAttribute("data-theme", "dark");
  }
}

// slider de ofertas
const sliders = document.querySelectorAll(".productos__slider");

const prevButtons = document.querySelectorAll(".productos__arrow--left");
const nextButtons = document.querySelectorAll(".productos__arrow--right");

nextButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    sliders[index].scrollBy({
      left: 300,
      behavior: "smooth",
    });
  });
});

prevButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    sliders[index].scrollBy({
      left: -300,
      behavior: "smooth",
    });
  });
});

// slider de destacados
const destacadosSlider = document.querySelector(".destacados__slider");

const destacadosLeft = document.querySelector(".destacados__arrow--left");

const destacadosRight = document.querySelector(".destacados__arrow--right");

destacadosRight.addEventListener("click", () => {
  destacadosSlider.scrollLeft += 320;
});

destacadosLeft.addEventListener("click", () => {
  destacadosSlider.scrollLeft -= 320;
});

// sidebar de pedidos
const cartBtn = document.querySelector(".cart-btn");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
});

closeCart.addEventListener("click", closeSidebar);
cartOverlay.addEventListener("click", closeSidebar);

function closeSidebar() {
  cartSidebar.classList.remove("active");
  cartOverlay.classList.remove("active");
}
