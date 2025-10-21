// Año dinámico en el footer
document.getElementById('y').textContent = new Date().getFullYear();

// Toggle menú móvil
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
navToggle?.addEventListener('click', () => {
  navMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', navMenu.classList.contains('is-open'));
});

// Botón volver arriba
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 600) toTop.classList.add('show');
  else toTop.classList.remove('show');
});
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Carrito
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let total = carrito.reduce((sum, item) => sum + item.precio * (item.cantidad || 1), 0);

const cartBtn = document.getElementById("cartBtn");
const cart = document.getElementById("cart");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

// Abrir y cerrar carrito
cartBtn?.addEventListener("click", () => cart.classList.add("open"));
closeCart?.addEventListener("click", () => cart.classList.remove("open"));

// Agregar productos
document.querySelectorAll("[data-add]").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-add");
    const card = btn.closest(".card");
    const nombre = card.querySelector("h3").textContent;
    const precio = 150; // Precio fijo
    const imagen = card.querySelector("img").src;

    // Verificar si ya existe en el carrito
    const existente = carrito.find(item => item.id === id);
    if (existente) {
      existente.cantidad = (existente.cantidad || 1) + 1;
    } else {
      carrito.push({ id, nombre, precio, cantidad: 1, imagen });
    }

    total += precio;
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarCarrito();
    alert(`Añadido al carrito: ${nombre}`);
  });
});

function actualizarCarrito() {
  cartItems.innerHTML = "";
  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}" style="width:50px; height:50px; object-fit:cover; border-radius:6px; margin-right:10px;">
      <span>${item.nombre} - $${item.precio} x ${item.cantidad}</span>
      <button onclick="eliminarDelCarrito(${index})">&times;</button>
    `;
    li.style.display = "flex";
    li.style.alignItems = "center";
    li.style.justifyContent = "space-between";
    li.style.gap = "10px";
    cartItems.appendChild(li);
  });

  cartTotal.textContent = total;
  cartCount.textContent = carrito.reduce((sum, i) => sum + (i.cantidad || 1), 0);
}

function eliminarDelCarrito(index) {
  total -= carrito[index].precio * (carrito[index].cantidad || 1);
  carrito.splice(index, 1);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  actualizarCarrito();
}

// Inicializar carrito al cargar
actualizarCarrito();

// Buscador de productos
const searchInput = document.getElementById("search");
const productList = document.getElementById("productList");

searchInput?.addEventListener("keyup", () => {
  const query = searchInput.value.toLowerCase();
  const cards = productList.querySelectorAll(".card");
  cards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const desc = card.querySelector("p").textContent.toLowerCase();
    card.style.display = (title.includes(query) || desc.includes(query)) ? "block" : "none";
  });
});

// Hero carousel
const heroImgs = document.querySelectorAll('.hero__media.carrusel .carrusel-img');
let heroIndex = 0;
setInterval(() => {
  heroImgs[heroIndex]?.classList.remove('active');
  heroIndex = (heroIndex + 1) % heroImgs.length;
  heroImgs[heroIndex]?.classList.add('active');
}, 3500);

// Modal Kit Accesorio
const modal = document.getElementById("modalKit");
const span = document.querySelector('.close');
const mainImg = document.querySelector('img[alt="Kit de Accesorio Facial"]');

document.querySelectorAll('.card a').forEach(btn => {
  if (btn.textContent.includes('Ver más') && btn.closest('.card').querySelector('h3').textContent.includes('Accesorio')) {
    btn.addEventListener('click', e => {
      e.preventDefault();
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
    });
  }
});

span?.addEventListener('click', () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
});

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

document.querySelectorAll('.color').forEach(opt => {
  opt.addEventListener('click', () => {
    const color = opt.dataset.color;
    let src = "";
    if (color === "Rosado") src = "kitrosa.jpg";
    if (color === "Verde") src = "kitverde.jpg";
    if (color === "Morado") src = "kitmorado.jpg";
    if (mainImg) mainImg.src = src;
    document.querySelectorAll('.color').forEach(c => c.style.border = "none");
    opt.style.border = "3px solid #ff80aa";
    setTimeout(() => {
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    }, 600);
  });
});
const btnAccesorio = document.querySelector('button[data-add="kit-accesorio-facial"]');

btnAccesorio.addEventListener('click', e => {
  e.preventDefault();
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
});


document.querySelectorAll('.mini-imagenes img').forEach(opt => {
  opt.addEventListener('click', () => {
    const color = opt.dataset.color; 
    let src = "";

    if(color==="Rosa") src="kitrosa.jpg";
    if(color==="Verde") src="kitverde.jpg";
    if(color==="Morado") src="kitmorado.jpg";
    if(color==="Azul") src="Accesorios faciales.jpg"; 

    if(mainImg) mainImg.src = src; 
  });
});







