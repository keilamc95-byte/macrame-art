
// admin.js
// Simulación de pedidos en tiempo real (sin backend aún)

// 1) Seleccionar los elementos del DOM
const orders = document.getElementById('orders');
const notifs = document.getElementById('notifs');
const btnSimulate = document.getElementById('simulate');

// 2) Agregar evento al botón "Simular nuevo pedido"
btnSimulate.addEventListener('click', () => {
    
  // Crear un número aleatorio de pedido
  const id = Math.floor(100 + Math.random() * 900);

  // Obtener hora actual para mostrar en notificación
  const now = new Date().toLocaleTimeString();

  // Crear nuevo pedido en la lista
  const li = document.createElement('li');
  li.textContent = `Pedido #${id} - Pendiente`;
  orders.prepend(li);

  // Crear notificación visual
  const msg = document.createElement('div');
  msg.textContent = `[${now}] Nuevo pedido #${id}`;
  msg.style.background = '#fff7f0';
  msg.style.padding = '6px';
  msg.style.margin = '4px 0';
  msg.style.borderRadius = '6px';

  // Mostrar la notificación arriba
  notifs.prepend(msg);

  // Borrar la notificación después de unos segundos
  setTimeout(() => {
    msg.remove();
  }, 8000);
  
});