/* ============================================================
   DATOS Y FUNCIONAMIENTO DE LA PÁGINA
   ------------------------------------------------------------
   Para cambiar los productos, el teléfono o los precios,
   se edita este archivo. No hace falta tocar el HTML.
   ============================================================ */

/* 1) NÚMERO DE WHATSAPP
      Va con código de país y sin signos: 54 9 383 400-0000 -> 5493834000000
      Reemplazar por el número real. */
const WHATSAPP = "5493834000000";

/* 2) LISTA DE PRODUCTOS
      Cada producto tiene: nombre, precio, descripción y sus fotos.
      Para agregar uno, se copia un bloque completo y se cambian los datos. */
const PRODUCTOS = [
  {
    nombre: "Nueces",
    precio: "$ 9.000 el kilo",
    descripcion: "Nueces peladas, de cosecha del año. Se venden por kilo o en bolsas de medio kilo.",
    fotos: ["fotos/nueces_1.jpg", "fotos/nueces_2.jpg", "fotos/nueces_3.jpg"]
  },
  {
    nombre: "Dulce de cayote",
    precio: "$ 6.000",
    descripcion: "Casero, con o sin nueces. Frasco de 500 gramos. Ideal para el postre o con queso.",
    fotos: ["fotos/dulce_de_cayote_1.jpg", "fotos/dulce_de_cayote_2.jpg", "fotos/dulce_de_cayote_3.jpg"]
  },
  {
    nombre: "Aceite de oliva",
    precio: "$ 12.000",
    descripcion: "Extra virgen, de aceitunas de la zona. Botella de 500 mililitros.",
    fotos: ["fotos/aceite_de_oliva_1.jpg", "fotos/aceite_de_oliva_2.jpg"]
  },
  {
    nombre: "Aceitunas",
    precio: "$ 5.500",
    descripcion: "Aceitunas en salmuera, listas para servir. Frasco de 1 kilo.",
    fotos: ["fotos/aceitunas_1.jpg"]
  },
  {
    nombre: "Vino tinto",
    precio: "$ 8.500",
    descripcion: "Botella de 750 mililitros. Venta exclusiva a mayores de 18 años.",
    fotos: ["fotos/vino_tinto_1.jpg", "fotos/vino_tinto_2.jpg", "fotos/vino_tinto_3.jpg"]
  },
  {
    nombre: "Alfajores",
    precio: "$ 7.000 la docena",
    descripcion: "Artesanales, rellenos de dulce de leche. También se venden por media docena.",
    fotos: ["fotos/alfajores_1.jpg", "fotos/alfajores_2.jpg"]
  }
];

/* ------------------------------------------------------------
   A partir de acá no hace falta tocar nada.
   ------------------------------------------------------------ */

const grilla = document.getElementById("grilla");
const ventana = document.getElementById("detalle");
const fotoGrande = document.getElementById("detalle-foto");
const minis = document.getElementById("detalle-minis");

/* Arma un enlace de WhatsApp con un mensaje ya escrito */
function enlaceWhatsApp(texto) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
}

/* 3) DIBUJA LAS TARJETAS de todos los productos */
PRODUCTOS.forEach(function (producto, indice) {
  const tarjeta = document.createElement("button");
  tarjeta.type = "button";
  tarjeta.className = "tarjeta";
  tarjeta.innerHTML =
    '<img src="' + producto.fotos[0] + '" alt="' + producto.nombre + '" loading="lazy">' +
    '<h3 class="tarjeta-nombre">' + producto.nombre + "</h3>" +
    '<p class="tarjeta-precio">' + producto.precio + "</p>" +
    '<p class="tarjeta-desc">' + producto.descripcion + "</p>";

  tarjeta.addEventListener("click", function () {
    abrirProducto(indice);
  });

  grilla.appendChild(tarjeta);
});

/* 4) ABRE LA VENTANA con las fotos y la descripción del producto */
function abrirProducto(indice) {
  const producto = PRODUCTOS[indice];

  ventana.querySelector("#detalle-nombre").textContent = producto.nombre;
  ventana.querySelector("#detalle-precio").textContent = producto.precio;
  ventana.querySelector("#detalle-texto").textContent = producto.descripcion;
  ventana.querySelector("#detalle-pedir").href = enlaceWhatsApp(
    "Hola, quiero pedir: " + producto.nombre + " (" + producto.precio + ")"
  );

  /* Miniaturas de todas las fotos del producto */
  minis.innerHTML = "";
  producto.fotos.forEach(function (ruta, numero) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.innerHTML = '<img src="' + ruta + '" alt="Foto ' + (numero + 1) + '">';
    boton.addEventListener("click", function () {
      mostrarFoto(ruta, boton);
    });
    minis.appendChild(boton);
  });

  mostrarFoto(producto.fotos[0], minis.firstChild);
  fotoGrande.alt = producto.nombre;
  ventana.showModal();
}

/* Cambia la foto grande y marca la miniatura elegida */
function mostrarFoto(ruta, boton) {
  fotoGrande.src = ruta;
  Array.prototype.forEach.call(minis.children, function (otra) {
    otra.classList.toggle("activa", otra === boton);
  });
}

/* 5) CERRAR LA VENTANA */
document.getElementById("cerrar").addEventListener("click", function () {
  ventana.close();
});
ventana.addEventListener("click", function (evento) {
  if (evento.target === ventana) ventana.close();
});

/* 6) LOS BOTONES "Pedir" DEL ENCABEZADO Y DEL PIE */
Array.prototype.forEach.call(
  document.querySelectorAll("[data-whatsapp]"),
  function (enlace) {
    enlace.href = enlaceWhatsApp("Hola, quiero hacer un pedido de productos regionales.");
  }
);
