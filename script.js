let productos = JSON.parse(localStorage.getItem("productos")) || [];

function agregarProducto() {
  const nombre = document.getElementById("nombre").value;
  const cantidad = document.getElementById("cantidad").value;
  const precio = document.getElementById("precio").value;

  if (nombre === "" || cantidad === "" || precio === "") {
    alert("Completa todos los campos");
    return;
  }

  productos.push({ nombre, cantidad, precio });

  guardar();
  renderizar();

  document.getElementById("nombre").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("precio").value = "";
}

function renderizar() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  productos.forEach((producto, index) => {
    const li = document.createElement("li");
    li.textContent = `${producto.nombre} - Cantidad: ${producto.cantidad} - $${producto.precio}`;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.onclick = () => {
      productos.splice(index, 1);
      guardar();
      renderizar();
    };

    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}

function guardar() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

renderizar();