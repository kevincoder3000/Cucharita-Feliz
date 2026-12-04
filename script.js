/* =========================================
   CUCHARITA FELIZ - JAVASCRIPT
   ========================================= */

const PRODUCTOS_POSTRES = [
  {
    id: 1,
    nombre: 'Torta de Chocolate',
    categoria: 'Tortas',
    precio: 18.0,
    porciones: '8 porciones',
    conservantes: 'Sin conservantes',
    destacado: true,
    descripcion:
      'Deliciosa torta esponjosa de chocolate, con relleno cremoso y cobertura de ganache.'
  },
  {
    id: 2,
    nombre: 'Torta de Fresa',
    categoria: 'Tortas',
    precio: 18.0,
    porciones: '8 porciones',
    conservantes: 'Sin conservantes',
    destacado: false,
    descripcion: 'Bizcocho suave con crema fresca y fresas seleccionadas.'
  },
  {
    id: 3,
    nombre: 'Torta de Limón',
    categoria: 'Tortas',
    precio: 16.0,
    porciones: '8 porciones',
    conservantes: 'Sin conservantes',
    destacado: false,
    descripcion:
      'Equilibrio cítrico refrescante con cobertura suave y textura ligera.'
  },
  {
    id: 4,
    nombre: 'Cupcake de Vainilla',
    categoria: 'Cupcakes',
    precio: 6.0,
    porciones: '1 porción',
    conservantes: 'Sin conservantes',
    destacado: true,
    descripcion: 'Cupcake artesanal de vainilla coronado con crema batida.'
  },
  {
    id: 5,
    nombre: 'Cupcake de Chocolate',
    categoria: 'Cupcakes',
    precio: 6.0,
    porciones: '1 porción',
    conservantes: 'Sin conservantes',
    destacado: false,
    descripcion: 'Cupcake intenso de cacao con cubierta cremosa de chocolate.'
  },
  {
    id: 6,
    nombre: 'Postre en Vaso',
    categoria: 'Postres en vaso',
    precio: 8.0,
    porciones: '1 porción',
    conservantes: 'Sin conservantes',
    destacado: true,
    descripcion:
      'Capas cremosas y dulces servidas en vaso listo para disfrutar.'
  },
  {
    id: 7,
    nombre: 'Brownie Clásico',
    categoria: 'Otros',
    precio: 7.0,
    porciones: '1 porción',
    conservantes: 'Sin conservantes',
    destacado: true,
    descripcion: 'Brownie húmedo por dentro y ligeramente crocante por fuera.'
  },
  {
    id: 8,
    nombre: 'Galletas con Chispas',
    categoria: 'Galletas',
    precio: 5.0,
    porciones: '3 unidades',
    conservantes: 'Sin conservantes',
    destacado: false,
    descripcion:
      'Galletas suaves por dentro y doradas con chispas de chocolate.'
  }
];

const IMAGENES_POSTRES = {
  1: 'img/torta-chocolate.png',
  2: 'img/postre-vaso.png',
  3: 'img/torta-limon.png',
  4: 'img/cupcake-vainilla.png',
  5: 'img/cupcake-chocolate.png',
  6: 'img/postre-vaso.png',
  7: 'img/brownie.png',
  8: 'img/galletas.png'
};

let carrito = [];
let productoSeleccionado = 1;
let categoriaActual = 'Todos';
let pasoPedido = 1;
let datosPedido = {
  nombre: '',
  telefono: '',
  correo: ''
};

document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-link[data-route]');
  const viewSections = document.querySelectorAll('.view-section');
  const categoryItems = document.querySelectorAll('.category-item');
  const buscarInput = document.getElementById('buscar-postre');

  function formatoPrecio(precio) {
    return 'S/ ' + precio.toFixed(2);
  }

  function buscarProducto(id) {
    return PRODUCTOS_POSTRES.find((producto) => producto.id === id);
  }

  function obtenerImagen(id) {
    return IMAGENES_POSTRES[id] || '';
  }

  function crearTarjetaCatalogo(postre) {
    const imgSrc = obtenerImagen(postre.id);

    return `
      <article class="catalog-card">
        <div>
          <div class="catalog-card-img" data-detalle="${postre.id}" title="Ver detalle">
            ${
              imgSrc
                ? `<img
                    src="${imgSrc}"
                    alt="${postre.nombre}"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';"
                  >
                  <i class="fa-solid fa-cake-candles" style="display:none;"></i>`
                : `<i class="fa-solid fa-cake-candles"></i>`
            }
          </div>

          <h3 class="catalog-card-title" data-detalle="${postre.id}">
            ${postre.nombre}
          </h3>
        </div>

        <div class="catalog-card-bottom">
          <span class="catalog-card-price">${formatoPrecio(postre.precio)}</span>
          <button
            type="button"
            class="btn-cart-circle"
            data-agregar="${postre.id}"
            title="Agregar al carrito"
            aria-label="Agregar ${postre.nombre} al carrito"
          >
            <i class="fa-solid fa-cart-shopping"></i>
          </button>
        </div>
      </article>
    `;
  }

  function renderDestacados() {
    const container = document.getElementById('featured-list');
    if (!container) return;

    const destacados = PRODUCTOS_POSTRES.filter((item) => item.destacado);
    container.innerHTML = destacados
      .map((postre) => crearTarjetaCatalogo(postre))
      .join('');
  }

  function filtrarYRenderizarCatalogo() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    const texto = buscarInput ? buscarInput.value.trim().toLowerCase() : '';

    const filtrados = PRODUCTOS_POSTRES.filter((postre) => {
      const coincideCategoria =
        categoriaActual === 'Todos' || postre.categoria === categoriaActual;
      const coincideTexto =
        !texto ||
        postre.nombre.toLowerCase().includes(texto) ||
        postre.categoria.toLowerCase().includes(texto);

      return coincideCategoria && coincideTexto;
    });

    if (filtrados.length === 0) {
      grid.innerHTML = `
        <p style="grid-column: 1 / -1; color: #7a4b3e; padding: 12px 0;">
          No se encontraron postres en esta categoría o búsqueda.
        </p>
      `;
      return;
    }

    grid.innerHTML = filtrados
      .map((postre) => crearTarjetaCatalogo(postre))
      .join('');
  }

  if (buscarInput) {
    buscarInput.addEventListener('input', filtrarYRenderizarCatalogo);
  }

  categoryItems.forEach((item) => {
    item.addEventListener('click', () => {
      categoryItems.forEach((li) => li.classList.remove('active'));
      item.classList.add('active');
      categoriaActual = item.dataset.category || 'Todos';
      filtrarYRenderizarCatalogo();
    });
  });

  function renderDetalle() {
    const postre = buscarProducto(productoSeleccionado);
    const container = document.getElementById('view-detalle');
    if (!postre || !container) return;

    const imgSrc = obtenerImagen(postre.id);

    container.innerHTML = `
      <div style="background:#fff; border:1.5px solid #f3e4e8; border-radius:20px; padding:28px;">
        <button class="btn-pink" data-route="catalogo" style="margin-bottom:20px;">
          <i class="fa-solid fa-arrow-left"></i> Volver al catálogo
        </button>

        <div style="display:flex; flex-wrap:wrap; gap:30px; align-items:center;">
          <div style="flex:1; min-width:240px; max-width:360px; background:#fde8ee; border-radius:18px; overflow:hidden; height:250px; display:flex; align-items:center; justify-content:center;">
            ${
              imgSrc
                ? `<img src="${imgSrc}" alt="${postre.nombre}" style="width:100%; height:100%; object-fit:cover;" onerror="this.style.display='none';">`
                : `<i class="fa-solid fa-cake-candles" style="font-size:4rem; color:#ef2b6b;"></i>`
            }
          </div>

          <div style="flex:1; min-width:250px;">
            <h1 style="font-size:2rem; margin-bottom:8px;">${postre.nombre}</h1>
            <p style="font-size:1.5rem; font-weight:700; color:#ef2b6b; margin-bottom:14px;">
              ${formatoPrecio(postre.precio)}
            </p>
            <p style="color:#7a4b3e; margin-bottom:16px; line-height:1.5;">
              ${postre.descripcion}
            </p>
            <p style="margin-bottom:6px;"><strong>Categoría:</strong> ${postre.categoria}</p>
            <p style="margin-bottom:6px;"><strong>Porciones:</strong> ${postre.porciones}</p>
            <p style="margin-bottom:20px;"><strong>${postre.conservantes}</strong></p>

            <button class="btn-pink" data-agregar="${postre.id}">
              <i class="fa-solid fa-cart-shopping"></i> Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function agregarCarrito(id) {
    const postre = buscarProducto(id);
    if (!postre) return;

    const existente = carrito.find((item) => item.id === id);
    if (existente) {
      existente.cantidad++;
    } else {
      carrito.push({ id, cantidad: 1 });
    }

    actualizarContador();
  }

  function actualizarContador() {
    const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const contador = document.getElementById('cart-count');
    if (contador) {
      contador.textContent = totalUnidades;
    }
  }

  function renderCarrito() {
    const container = document.getElementById('view-carrito');
    if (!container) return;

    let html = `
      <div class="cart-wrapper">
        <h1 class="cart-title">Tu carrito</h1>
    `;

    if (carrito.length === 0) {
      html += `
        <div class="cart-empty">
          <p>Tu carrito está vacío.</p>
          <button class="btn-pink" data-route="catalogo">Ir al catálogo</button>
        </div>
      `;
    } else {
      let total = 0;

      html += `<div class="cart-items-list">`;

      carrito.forEach((item) => {
        const postre = buscarProducto(item.id);
        if (!postre) return;

        const imgSrc = obtenerImagen(postre.id);
        const subtotal = postre.precio * item.cantidad;
        total += subtotal;

        html += `
          <article class="cart-item-row">
            <div class="cart-item-thumb" data-detalle="${postre.id}">
              ${
                imgSrc
                  ? `<img src="${imgSrc}" alt="${postre.nombre}" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';">
                     <i class="fa-solid fa-cake-candles" style="display:none;"></i>`
                  : `<i class="fa-solid fa-cake-candles"></i>`
              }
            </div>

            <div class="cart-item-info">
              <h3 class="cart-item-name" data-detalle="${postre.id}">${postre.nombre}</h3>
              <span class="cart-item-price">${formatoPrecio(postre.precio)}</span>
            </div>

            <div class="cart-qty-control">
              <button type="button" class="qty-btn" data-restar="${postre.id}" aria-label="Disminuir cantidad">−</button>
              <span class="qty-value">${item.cantidad}</span>
              <button type="button" class="qty-btn" data-sumar="${postre.id}" aria-label="Aumentar cantidad">+</button>
            </div>

            <button type="button" class="cart-remove-btn" data-eliminar="${postre.id}" title="Eliminar" aria-label="Eliminar ${postre.nombre}">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </article>
        `;
      });

      html += `
        </div>

        <div class="cart-total-bar">
          <span class="cart-total-label">Total:</span>
          <strong class="cart-total-amount">${formatoPrecio(total)}</strong>
        </div>

        <div class="cart-checkout-action">
          <button type="button" class="btn-checkout-pill" data-route="pedido">
            <span>Finalizar pedido</span>
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      `;
    }

    html += `</div>`;
    container.innerHTML = html;
  }

  function cambiarCantidad(id, cambio) {
    const item = carrito.find((producto) => producto.id === id);
    if (!item) return;

    item.cantidad += cambio;
    if (item.cantidad <= 0) {
      carrito = carrito.filter((producto) => producto.id !== id);
    }

    actualizarContador();
    renderCarrito();
  }

  function eliminarProducto(id) {
    carrito = carrito.filter((producto) => producto.id !== id);
    actualizarContador();
    renderCarrito();
  }

  function renderStepper(pasoActual) {
    const pasos = [
      { num: 1, label: 'Datos' },
      { num: 2, label: 'Envío' },
      { num: 3, label: 'Pago' }
    ];

    return `
      <div class="checkout-stepper" aria-label="Progreso del pedido">
        ${pasos
          .map((paso, idx) => {
            const esActivo = paso.num === pasoActual;
            const esCompletado = paso.num < pasoActual;
            const estadoClase = esActivo
              ? 'is-active'
              : esCompletado
                ? 'is-done'
                : '';
            const lineaClase = paso.num < pasoActual ? 'is-filled' : '';

            return `
              <div class="stepper-step ${estadoClase}">
                <div class="stepper-circle">${paso.num}</div>
                <span class="stepper-label">${paso.label}</span>
              </div>
              ${idx < pasos.length - 1 ? `<div class="stepper-line ${lineaClase}"></div>` : ''}
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderPedido() {
    const container = document.getElementById('view-pedido');
    if (!container) return;

    if (pasoPedido === 2) {
      container.innerHTML = `
        <div class="checkout-wrapper">
          ${renderStepper(2)}
          <h1 class="checkout-heading">Datos de Envío</h1>
          <p class="checkout-subtext">Paso 2 de 3 — Coordinaremos la entrega para <strong>${datosPedido.nombre || 'tu pedido'}</strong>.</p>
          <div class="checkout-actions-row">
            <button type="button" class="btn-checkout-secondary" id="btn-volver-paso-1">
              <i class="fa-solid fa-chevron-left"></i>
              <span>Volver a Datos</span>
            </button>
            <button type="button" class="btn-checkout-pill" id="btn-ir-paso-3">
              <span>Continuar</span>
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      `;
      return;
    }

    if (pasoPedido === 3) {
      const total = carrito.reduce((acc, item) => {
        const postre = buscarProducto(item.id);
        return acc + (postre ? postre.precio * item.cantidad : 0);
      }, 0);

      container.innerHTML = `
        <div class="checkout-wrapper">
          ${renderStepper(3)}
          <h1 class="checkout-heading">Pago</h1>
          <p class="checkout-subtext">Total a pagar: <strong>${formatoPrecio(total)}</strong></p>
          <form id="form-pedido" class="checkout-form">
            <div class="checkout-actions-row">
              <button type="button" class="btn-checkout-secondary" id="btn-volver-paso-2">
                <i class="fa-solid fa-chevron-left"></i>
                <span>Atrás</span>
              </button>
              <button type="submit" class="btn-checkout-pill">
                <span>Confirmar pedido</span>
                <i class="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </form>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="checkout-wrapper">
        ${renderStepper(1)}

        <h1 class="checkout-heading">Datos del Cliente</h1>

        <form id="form-datos-cliente" class="checkout-form">
          <div class="checkout-field-box">
            <i class="fa-regular fa-user"></i>
            <input
              type="text"
              name="nombre"
              placeholder="Nombre y Apellido"
              value="${datosPedido.nombre}"
              required
            />
          </div>

          <div class="checkout-field-box">
            <i class="fa-solid fa-phone"></i>
            <input
              type="tel"
              name="telefono"
              placeholder="Teléfono"
              value="${datosPedido.telefono}"
              required
            />
          </div>

          <div class="checkout-field-box">
            <i class="fa-regular fa-envelope"></i>
            <input
              type="email"
              name="correo"
              placeholder="Correo"
              value="${datosPedido.correo}"
              required
            />
          </div>

          <div class="checkout-submit-wrap">
            <button type="submit" class="btn-checkout-pill">
              <span>Continuar</span>
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </form>
      </div>
    `;
  }

  function renderNosotros() {
    const container = document.getElementById('view-nosotros');
    if (!container) return;

    container.innerHTML = `
      <div class="about-wrapper">
        <div class="about-hero">
          <div class="about-image-box">
            <img
              src="img/nosotros-cupcakes.jpg"
              alt="Cupcakes de Cucharita Feliz"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';"
            >
            <i class="fa-solid fa-cake-candles about-image-fallback" style="display:none;"></i>
          </div>

          <div class="about-content">
            <h2 class="about-title">
              <span>Sobre Nosotros</span>
              <i class="fa-regular fa-heart"></i>
            </h2>
            <p class="about-description">
              Somos Cucharita Feliz, un emprendimiento dedicado a endulzar tus
              momentos especiales con postres caseros, frescos y elaborados con
              ingredientes de calidad.
            </p>
          </div>
        </div>

        <div class="about-values-grid">
          <article class="about-value-card">
            <i class="fa-solid fa-cookie-bite"></i>
            <span>Calidad<br>casera</span>
          </article>

          <article class="about-value-card">
            <i class="fa-regular fa-heart"></i>
            <span>Pasión<br>por lo dulce</span>
          </article>

          <article class="about-value-card">
            <i class="fa-solid fa-leaf"></i>
            <span>Ingredientes<br>frescos</span>
          </article>
        </div>
      </div>
    `;
  }

  function renderContacto() {
    const container = document.getElementById('view-contacto');
    if (!container) return;

    container.innerHTML = `
      <div class="contact-wrapper">
        <div class="contact-header">
          <div class="contact-sparkles" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <h2>Contáctanos</h2>
        </div>

        <div class="contact-layout">
          <div class="contact-info">
            <ul class="contact-details">
              <li>
                <i class="fa-solid fa-phone"></i>
                <span>+51 987 654 321</span>
              </li>
              <li>
                <i class="fa-regular fa-envelope"></i>
                <span>info@cucharitafeliz.pe</span>
              </li>
              <li>
                <i class="fa-solid fa-location-dot"></i>
                <span>Lima, Perú</span>
              </li>
            </ul>

            <div class="contact-socials">
              <a
                href="#contacto"
                class="contact-social-btn ig"
                aria-label="Instagram"
                title="Instagram"
              >
                <i class="fa-brands fa-instagram"></i>
              </a>
              <a
                href="#contacto"
                class="contact-social-btn fb"
                aria-label="Facebook"
                title="Facebook"
              >
                <i class="fa-brands fa-facebook-f"></i>
              </a>
              <a
                href="#contacto"
                class="contact-social-btn tt"
                aria-label="TikTok"
                title="TikTok"
              >
                <i class="fa-brands fa-tiktok"></i>
              </a>
            </div>
          </div>

          <form class="contact-form" id="form-contacto">
            <div class="contact-input-box">
              <i class="fa-regular fa-user"></i>
              <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                required
              >
            </div>

            <div class="contact-input-box">
              <i class="fa-regular fa-envelope"></i>
              <input
                type="email"
                name="correo"
                placeholder="Correo"
                required
              >
            </div>

            <div class="contact-input-box contact-textarea-box">
              <i class="fa-regular fa-comment-dots"></i>
              <textarea
                name="mensaje"
                rows="4"
                placeholder="Mensaje"
                required
              ></textarea>
            </div>

            <button type="submit" class="btn-contact-send">
              <i class="fa-regular fa-paper-plane"></i>
              <span>Enviar</span>
            </button>

            <p class="contact-feedback" id="contact-feedback"></p>
          </form>
        </div>
      </div>
    `;
  }

  function navigateTo(routeName) {
    const targetSection = document.getElementById(`view-${routeName}`);
    if (!targetSection) return;

    viewSections.forEach((section) => section.classList.remove('active'));
    targetSection.classList.add('active');

    navItems.forEach((item) => {
      item.classList.toggle('active', item.dataset.route === routeName);
    });

    if (routeName === 'catalogo') filtrarYRenderizarCatalogo();
    if (routeName === 'detalle') renderDetalle();
    if (routeName === 'carrito') renderCarrito();
    if (routeName === 'pedido') {
      pasoPedido = 1;
      renderPedido();
    }
    if (routeName === 'nosotros') renderNosotros();
    if (routeName === 'contacto') renderContacto();

    window.history.replaceState(null, '', `#${routeName}`);
    window.scrollTo(0, 0);
  }

  document.addEventListener('click', (evento) => {
    const botonAgregar = evento.target.closest('[data-agregar]');
    if (botonAgregar) {
      agregarCarrito(Number(botonAgregar.dataset.agregar));
      return;
    }

    const botonDetalle = evento.target.closest('[data-detalle]');
    if (botonDetalle) {
      productoSeleccionado = Number(botonDetalle.dataset.detalle);
      navigateTo('detalle');
      return;
    }

    const botonSumar = evento.target.closest('[data-sumar]');
    if (botonSumar) {
      cambiarCantidad(Number(botonSumar.dataset.sumar), 1);
      return;
    }

    const botonRestar = evento.target.closest('[data-restar]');
    if (botonRestar) {
      cambiarCantidad(Number(botonRestar.dataset.restar), -1);
      return;
    }

    const botonEliminar = evento.target.closest('[data-eliminar]');
    if (botonEliminar) {
      eliminarProducto(Number(botonEliminar.dataset.eliminar));
      return;
    }

    if (evento.target.closest('#btn-volver-paso-1')) {
      pasoPedido = 1;
      renderPedido();
      return;
    }

    if (evento.target.closest('#btn-ir-paso-3')) {
      pasoPedido = 3;
      renderPedido();
      return;
    }

    if (evento.target.closest('#btn-volver-paso-2')) {
      pasoPedido = 2;
      renderPedido();
      return;
    }

    const botonRuta = evento.target.closest('[data-route]');
    if (botonRuta) {
      navigateTo(botonRuta.dataset.route);
    }
  });

  document.addEventListener('submit', (evento) => {
    if (evento.target.id === 'form-datos-cliente') {
      evento.preventDefault();
      const formData = new FormData(evento.target);
      datosPedido = {
        nombre: String(formData.get('nombre') || '').trim(),
        telefono: String(formData.get('telefono') || '').trim(),
        correo: String(formData.get('correo') || '').trim()
      };
      pasoPedido = 2;
      renderPedido();
      return;
    }

    if (evento.target.id === 'form-pedido') {
      evento.preventDefault();
      if (carrito.length === 0) {
        alert('Primero agrega productos al carrito.');
        return;
      }
      alert('Pedido de demostración registrado.');
      carrito = [];
      pasoPedido = 1;
      datosPedido = { nombre: '', telefono: '', correo: '' };
      actualizarContador();
      evento.target.reset();
      navigateTo('inicio');
      return;
    }

    if (evento.target.id === 'form-contacto') {
      evento.preventDefault();
      const feedback = document.getElementById('contact-feedback');
      if (feedback) {
        feedback.textContent =
          '¡Gracias por escribirnos! Mensaje de demostración registrado.';
      }
      alert('Mensaje de demostración enviado.');
      evento.target.reset();
    }
  });

  renderDestacados();
  filtrarYRenderizarCatalogo();
  actualizarContador();

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) {
    navigateTo(initialHash);
  }
});
