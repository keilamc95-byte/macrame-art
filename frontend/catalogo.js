// catalogo.js — Cargar productos dinámicamente desde el backend
document.addEventListener("DOMContentLoaded", async () => {
  const contenedor = document.querySelector(".product-grid");

  try {
    // 1. Hacer la petición al backend
    const respuesta = await fetch("http://localhost:5000/api/products");
    const productos = await respuesta.json();

    // 2. Limpiar el contenedor antes de agregar productos
    contenedor.innerHTML = "";

    // 3. Recorrer los productos y crear tarjetas
    productos.forEach((producto) => {
      const card = document.createElement("article");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${producto.images?.[0] || 'images-macrame/default.jpg'}" alt="${producto.name}">
        <h4>${producto.name}</h4>
        <p>$${producto.price.toLocaleString('es-CO')}</p>
        <p>${producto.description}</p>
      `;

      contenedor.appendChild(card);
    });

  } catch (error) {
    contenedor.innerHTML = "<p>Error al cargar productos 😢</p>";
    console.error("Error cargando productos:", error);
  }
  let cart = [];

function addToCart(product) {
  cart.push(product);
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  container.innerHTML = '';
  cart.forEach((p, i) => {
    container.innerHTML += `<p>${p.name} - $${p.price} <button onclick="removeFromCart(${i})">Eliminar</button></p>`;
  });
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}
const card = document.createElement("article");
card.innerHTML = `
  <img src="${producto.images?.[0] || 'images-macrame/default.jpg'}">
  <h4>${producto.name}</h4>
  <p>$${producto.price}</p>
  <button onclick='addToCart(${JSON.stringify(producto)})'>Agregar al carrito</button>
`;

});

