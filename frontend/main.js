// main.js — Comportamiento principal y conexión con catálogo desde MongoDB
document.addEventListener('DOMContentLoaded', async () => {
  // 1. colocar el año actual en el footer
  const y = new Date().getFullYear();
  document.getElementById('anio')?.textContent = y;

  // 2. alternación del menú para pantallas pequeñas
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  btn?.addEventListener('click', () => {
    if (!nav) return;
    const shown = nav.style.display === 'block';
    nav.style.display = shown ? '' : 'block';
  });

  // 3. validación simple del formulario de contacto
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const feedback = document.querySelector('.form-feedback');

    if (!nombre || !email || !mensaje) {
      feedback.textContent = 'Por favor completa todos los campos.';
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      feedback.textContent = 'Por favor ingresa un email válido.';
      return;
    }

    // Simulación de envío (sin backend)
    feedback.textContent = 'Mensaje enviado. ¡Gracias! (simulado)';
    form.reset();
  });

  // -------------------------------
  // 4. Catálogo desde MongoDB
  // -------------------------------
  const contenedorCatalogo = document.querySelector('.product-grid');
  if (contenedorCatalogo) {
    try {
      const respuesta = await fetch('http://localhost:5000/api/products');
      const productos = await respuesta.json();

      contenedorCatalogo.innerHTML = ''; // limpiar antes de cargar

      productos.forEach((producto) => {
        const card = document.createElement('article');
        card.classList.add('card');
        card.innerHTML = `
          <img src="${producto.images?.[0] || 'images-macrame/default.jpg'}" alt="${producto.name}">
          <h4>${producto.name}</h4>
          <p>$${producto.price.toLocaleString('es-CO')}</p>
          <button class="add-to-cart" 
            data-id="${producto._id}" 
            data-name="${producto.name}" 
            data-price="${producto.price}">Agregar al carrito</button>
        `;
        contenedorCatalogo.appendChild(card);
      });
    } catch (error) {
      console.error('Error al cargar productos:', error);
      contenedorCatalogo.innerHTML = '<p>Error al cargar productos 😢</p>';
    }
  }

  // -------------------------------
  // 5. Carrito de compras y pedidos
  // -------------------------------
  let cart = [];

  // Función para renderizar carrito
  function renderCart() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    container.innerHTML = '';
    cart.forEach((p, i) => {
      container.innerHTML += `
        <p>${p.name} x${p.quantity} — $${(p.price * p.quantity).toLocaleString('es-CO')} 
        <button onclick="removeFromCart(${i})">❌</button></p>
      `;
    });
  }

  // Función global: agregar producto
  window.addToCart = function (product) {
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    renderCart();
  };

  // Función global: eliminar producto
  window.removeFromCart = function (index) {
    cart.splice(index, 1);
    renderCart();
  };

  // Detectar botones "Agregar al carrito"
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
      const id = e.target.dataset.id;
      const name = e.target.dataset.name;
      const price = parseFloat(e.target.dataset.price);

      addToCart({ _id: id, name, price });
      alert(`${name} agregado al carrito ✅`);
    }
  });

  // -------------------------------
  // 6. Enviar pedido al backend
  // -------------------------------
  const orderForm = document.getElementById('orderForm');
  orderForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const customerName = document.getElementById('customerName').value.trim();
    const email = document.getElementById('email').value.trim();

    if (cart.length === 0) {
      alert('Tu carrito está vacío 😢');
      return;
    }

    const items = cart.map((p) => ({
      productId: p._id,
      name: p.name,
      price: p.price,
      quantity: p.quantity,
    }));

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerName, email, items }),
      });

      const data = await res.json();
      document.querySelector('.order-feedback').textContent =
        'Pedido realizado con éxito ✅';
      cart = [];
      renderCart();
      orderForm.reset();
    } catch (err) {
      document.querySelector('.order-feedback').textContent =
        'Error al realizar pedido 😢';
      console.error(err);
    }
  });
});
