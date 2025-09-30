// Cargar productos desde un archivo JSON (simulacion)
fetch("productos.json")
  .then(respuesta => respuesta.json())
  .then(productos => mostrarProductos(productos));

let carrito = [];

// Mostrar productos tienda
function mostrarProductos(productos) {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";

  productos.forEach(producto => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <div class="info">
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <p>
          <span class="etiqueta-precio">Precio:</span> 
          <span class="valor-precio">$${producto.precio}</span>
        </p>

        <button class="boton-comprar" onclick="agregarAlCarrito(${producto.id}, '${producto.nombre}', ${producto.precio})">Comprar</button>
      </div>
    `;
    contenedor.appendChild(div);
  });
}

// Agregar productos al carro
function agregarAlCarrito(id, nombre, precio) {
  carrito.push({ id, nombre, precio });
  actualizarCarrito();
}

// Actualizar el carro
function actualizarCarrito() {
  const lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";

  let total = 0;
  carrito.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio}`;
    lista.appendChild(li);
    total += item.precio;
  });

  document.getElementById("total").textContent = `Total: $${total}`;
}

// Pagar el carrito
document.getElementById("boton-pagar").addEventListener("click", pagarCarrito);

function pagarCarrito() {
  const mensaje = document.getElementById("mensaje");

  if (carrito.length === 0) {
    mensaje.textContent = "El carrito está vacío. Agrega productos antes de pagar.";
    mensaje.className = "error";
    return;
  }

  // Simulacioon de pago exitoso
  mensaje.textContent = "Pago realizado con éxito. ¡Gracias por tu compra!";
  mensaje.className = "";

  // Vaciar carro
  carrito = [];
  actualizarCarrito();
}
