let carrito = [];

function agregarAlCarrito(producto) {
    carrito.push(producto);
    actualizarCarrito();
    alert("🧸 Agregado al carrito: " + producto);
}

function actualizarCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    carrito.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });
}

document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Gracias por tu mensaje 💗 Te responderemos pronto.");
    this.reset();
});
