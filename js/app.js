/* ==========================================================================
   app.js — Ciudadela Cibernética

   Requiere que productos.js se cargue ANTES que este archivo en el HTML,
   ya que este archivo usa la constante global PRODUCTOS definida ahí.
   ========================================================================== */

const WHATSAPP = '5219512226458';

const NEGOCIO = {
  telefono: '951 222 64 58',
  correo: 'ciudadelacibernetica@gmail.com',
  direccion: 'Oaxaca de Juárez, Oaxaca',
  horario: 'Lunes a sábado, 09:00 a 20:00',
   ubicacion: 'ubicacion',
  redes: 'proximamente',
};

/** enlace a WhatsApp   */
function enlaceWhatsApp(mensaje) {
  return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(mensaje);
}

const ICONO_WHATS =
 '<img class="marca__escudo" src="img/msj.png" alt="mensaje">';

/* --- Menú móvil --- */
function iniciarMenu() {
  const boton = document.querySelector('.menu__boton');
  const menu = document.getElementById('menu-principal');
  if (!boton || !menu) return;

  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('esta-abierto');
    boton.setAttribute('aria-expanded', String(abierto));
  });

  menu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && window.innerWidth < 900) {
      menu.classList.remove('esta-abierto');
      boton.setAttribute('aria-expanded', 'false');
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900) {
      menu.classList.remove('esta-abierto');
      boton.setAttribute('aria-expanded', 'false');
    }
  });
}

/* --- Enlaces de WhatsApp declarativos: <a data-whats="mensaje"> --- */
function iniciarEnlacesWhatsApp() {
  document.querySelectorAll('[data-whats]').forEach((el) => {
    el.setAttribute('href', enlaceWhatsApp(el.dataset.whats));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
}

/* --- Datos de contacto en el pie --- */
function iniciarDatosNegocio() {
  const mapa = {
    'dato-telefono': NEGOCIO.telefono,
    'dato-correo': NEGOCIO.correo,
    'dato-direccion': NEGOCIO.direccion,
    'dato-horario': NEGOCIO.horario,
    'dato-redes': NEGOCIO.redes,
    'dato-anio': new Date().getFullYear(),
  };
  Object.entries(mapa).forEach(([clase, valor]) => {
    document.querySelectorAll('.' + clase).forEach((el) => {
      el.textContent = valor;
    });
  });
}

/* --- Catálogo de productos --- */
function iniciarCatalogo() {
  const rejilla = document.getElementById('rejilla-productos');
  if (!rejilla) return;

  if (typeof PRODUCTOS === 'undefined') {
    console.error('PRODUCTOS no está definido. ');
    rejilla.innerHTML = '<p class="vacio">No se pudo cargar el catálogo.</p>';
    return;
  }

  const iconoCaja =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M21 8.5 12 3 3 8.5v7L12 21l9-5.5v-7Z"/><path d="M3 8.5 12 14l9-5.5M12 14v7"/></svg>';

  function dibujar(categoria) {
    const lista = categoria === 'todo' ? PRODUCTOS : PRODUCTOS.filter((p) => p.categoria === categoria);

    if (lista.length === 0) {
      rejilla.innerHTML =
        '<p class="vacio">Todavía no hay artículos en esta categoría. Escríbenos por WhatsApp y lo conseguimos.</p>';
      return;
    }

    rejilla.innerHTML = lista
      .map((p) => {
        const mensaje =
          'Hola Ciudadela Cibernética, quiero pedir este artículo:\n\n• ' +
          p.nombre +
          '\n• Precio publicado: ' +
          p.precio +
          '\n\n¿Está disponible?';
        const visual = p.imagen
          ? '<img src="' + p.imagen + '" alt="' + p.nombre + '" loading="lazy">'
          : iconoCaja;
        const etiqueta = p.etiqueta ? '<span class="producto__etiqueta">' + p.etiqueta + '</span>' : '';

        return (
          '<article class="producto">' +
          '<div class="producto__marco">' + visual + etiqueta + '</div>' +
          '<div class="producto__cuerpo">' +
          '<h3>' + p.nombre + '</h3>' +
          '<p class="producto__detalle">' + p.detalle + '</p>' +
          '<p class="producto__precio">' + p.precio + '</p>' +
          '<a class="boton boton--whats boton--ancho" href="' + enlaceWhatsApp(mensaje) + '" target="_blank" rel="noopener">' +
          ICONO_WHATS + 'Pedir por WhatsApp</a>' +
          '</div></article>'
        );
      })
      .join('');
  }

  const filtros = document.querySelectorAll('.filtro');
  filtros.forEach((f) => {
    f.addEventListener('click', () => {
      filtros.forEach((otro) => otro.setAttribute('aria-pressed', 'false'));
      f.setAttribute('aria-pressed', 'true');
      dibujar(f.dataset.categoria);
    });
  });

  dibujar('todo');
}

document.addEventListener('DOMContentLoaded', () => {
  iniciarMenu();
  iniciarEnlacesWhatsApp();
  iniciarDatosNegocio();
  iniciarCatalogo();
});