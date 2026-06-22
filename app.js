const contenedorPedidos = document.querySelector("#contenedorPedidos");
const totalPedidos = document.querySelector("#totalPedidos");
const importeTotal = document.querySelector("#importeTotal");

const formatoMoneda = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR"
});

const pedidosAlternativos = [
  {
    cliente: "Laura",
    menu: "Vegano",
    precio: 12.5,
    extras: ["aguacate", "hummus"],
    pagado: true
  },
  {
    cliente: "Mario",
    menu: "Fitness",
    precio: 14.95,
    extras: ["proteina extra"],
    pagado: false
  },
  {
    cliente: "Sonia",
    menu: "Infantil",
    precio: 9,
    extras: ["zumo", "fruta"],
    pagado: true
  },
  {
    cliente: "Daniel",
    menu: "Mediterraneo",
    precio: 13.75,
    extras: ["pan integral", "aceite de oliva"],
    pagado: false
  },
  {
    cliente: "Nadia",
    menu: "Bowl Proteico",
    precio: 15.5,
    extras: ["quinoa", "edamame", "salsa yogur"],
    pagado: true
  },
  {
    cliente: "Hugo",
    menu: "Detox",
    precio: 11.25,
    extras: ["smoothie verde"],
    pagado: false
  }
];

async function cargarPedidos() {
  try {
    const respuesta = await fetch("pedidos.json");
    const pedidos = await respuesta.json();

    mostrarPedidos(pedidos);
    mostrarResumen(pedidos);
  } catch (error) {
    mostrarPedidos(pedidosAlternativos);
    mostrarResumen(pedidosAlternativos);
  }
}

function mostrarPedidos(pedidos) {
  contenedorPedidos.innerHTML = pedidos.map((pedido) => {
    const claseEstado = pedido.pagado ? "pagado" : "pendiente";
    const textoEstado = pedido.pagado ? "Pagado" : "Pendiente";
    const extras = pedido.extras.map((extra) => `<li>${extra}</li>`).join("");

    return `
      <article class="pedido ${claseEstado}">
        <span class="etiqueta">Cliente</span>
        <h3>${pedido.cliente}</h3>
        <span class="etiqueta">Menú solicitado</span>
        <p class="menu">${pedido.menu}</p>

        <p class="detalle">
          <span>Precio</span>
          <strong>${formatoMoneda.format(pedido.precio)}</strong>
        </p>

        <span class="etiqueta">Extras</span>
        <ul class="extras">${extras}</ul>

        <span class="etiqueta">Estado del pago</span>
        <span class="estado ${claseEstado}">${textoEstado}</span>
      </article>
    `;
  }).join("");
}

function mostrarResumen(pedidos) {
  const importe = pedidos.reduce((total, pedido) => total + pedido.precio, 0);

  totalPedidos.textContent = pedidos.length;
  importeTotal.textContent = formatoMoneda.format(importe);
}

cargarPedidos();
