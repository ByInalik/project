// ================================================
// EJERCICIO 1: MENÚ HAMBURGUESA
// Archivo: js/main.js
// Funciona en: index.html, reportes.html,
//              nosotros.html, contacto.html
// ================================================

// PASO 1 — Buscar el botón hamburguesa en el HTML
const botonMenu = document.querySelector('#menu-toggle');

// PASO 2 — Buscar el nav en el HTML
const navMenu = document.querySelector('#nav-menu');

// PASO 3 — Escuchar el clic en el botón (solo si existe en el DOM)
if (botonMenu && navMenu) {
  botonMenu.addEventListener('click', function() {
    // PASO 4 — Alternar la clase 'open' en el nav
    navMenu.classList.toggle('open');

    // PASO 5 — Actualizar aria-expanded (accesibilidad)
    const estaAbierto = navMenu.classList.contains('open');
    botonMenu.setAttribute('aria-expanded', estaAbierto);
  });

  // PASO 6 — Cerrar el menú cuando el usuario toca un enlace
  const enlaces = navMenu.querySelectorAll('a');

  enlaces.forEach(function(enlace) {
    enlace.addEventListener('click', function() {
      navMenu.classList.remove('open');
      botonMenu.setAttribute('aria-expanded', 'false');
    });
  });
}


// ================================================
// EJERCICIO 2: VALIDAR FORMULARIO DE CONTACTO
// Funciona en: contacto.html
// ================================================

const formulario = document.querySelector('#form-contacto');

function mostrarError(idCampo, mensaje) {
  const campo = document.querySelector('#' + idCampo);
  const spanError = document.querySelector('#error-' + idCampo);
  
  if (campo && spanError) {
    // Busca el contenedor con la clase .campo
    const contenedorCampo = campo.closest('.campo');
    if (contenedorCampo) {
      contenedorCampo.classList.add('tiene-error'); // Activa el borde rojo en CSS
    }
    spanError.textContent = mensaje; // Pone el texto del error
  }
}

function limpiarError(idCampo) {
  const campo = document.querySelector('#' + idCampo);
  const spanError = document.querySelector('#error-' + idCampo);
  
  if (campo && spanError) {
    const contenedorCampo = campo.closest('.campo');
    if (contenedorCampo) {
      contenedorCampo.classList.remove('tiene-error'); // Quita el borde rojo
    }
    spanError.textContent = ''; // Limpia el texto del error
  }
}

if (formulario) {
  formulario.addEventListener('submit', function(evento) {
    // 1. Detener el envío automático
    evento.preventDefault();

    let hayErrores = false;
    const formExito = document.querySelector('#form-exito');

    // Ocultar mensaje de éxito previo si existía
    if (formExito) {
      formExito.style.display = 'none';
    }

    // 2. VALIDAR NOMBRE (mínimo 3 caracteres)
    const campoNombre = document.querySelector('#nombre');
    const valorNombre = campoNombre ? campoNombre.value.trim() : '';
    if (valorNombre.length < 3) {
      mostrarError('nombre', 'Por favor, escribe tu nombre completo (mínimo 3 caracteres)');
      hayErrores = true;
    } else {
      limpiarError('nombre');
    }

    // 3. VALIDAR EMAIL (debe tener @ y al menos 5 caracteres)
    const campoEmail = document.querySelector('#email');
    const valorEmail = campoEmail ? campoEmail.value.trim() : '';
    if (!valorEmail.includes('@') || valorEmail.length < 5) {
      mostrarError('email', 'Ingresa un correo electrónico válido');
      hayErrores = true;
    } else {
      limpiarError('email');
    }

    // 4. VALIDAR ASUNTO (no puede estar vacío)
    const campoAsunto = document.querySelector('#asunto');
    const valorAsunto = campoAsunto ? campoAsunto.value : '';
    if (valorAsunto === '') {
      mostrarError('asunto', 'Por favor, selecciona un asunto de la lista');
      hayErrores = true;
    } else {
      limpiarError('asunto');
    }

    // 5. VALIDAR MENSAJE (mínimo 10 caracteres)
    const campoMensaje = document.querySelector('#mensaje');
    const valorMensaje = campoMensaje ? campoMensaje.value.trim() : '';
    if (valorMensaje.length < 10) {
      mostrarError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
      hayErrores = true;
    } else {
      limpiarError('mensaje');
    }

    // 6. RESULTADO FINAL
    if (!hayErrores) {
      // Mostrar el mensaje de éxito
      if (formExito) {
        formExito.style.display = 'block';
      }
      // Limpiar los inputs del formulario
      formulario.reset();
    }
  });
}


// ================================================
// EJERCICIO 3: TARJETAS DINÁMICAS DESDE ARRAY
// Funciona en: index.html y reportes.html (o productos)
// Requiere: <div id="grid-tarjetas">
// ================================================

// Datos adaptados a la plataforma ambiental EcoVoz
const serviciosEcoVoz = [
  {
    id: 1,
    nombre: "Reporte Ciudadano",
    descripcion: "Genera alertas sobre contaminación, vertederos ilegales o daños forestales de manera ágil.",
    categoria: "Acceso Libre",
    imagen: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=400&h=250&fit=crop&q=80"
  },
  {
    id: 2,
    nombre: "Mapa de Calor",
    descripcion: "Visualiza las zonas geográficas con mayor índice de afectaciones reportadas en tiempo real.",
    categoria: "Visualizador",
    imagen: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=250&fit=crop&q=80"
  },
  {
    id: 3,
    nombre: "Estadísticas y Datos",
    descripcion: "Gráficas e indicadores clave sobre la resolución y estado de los incidentes gestionados.",
    categoria: "Módulo Pro",
    imagen: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop&q=80"
  },
  {
    id: 4,
    nombre: "Alertas Tempranas",
    descripcion: "Recibe avisos inmediatos ante contingencias ambientales críticas en tu localidad.",
    categoria: "Automatización",
    imagen: "https://images.unsplash.com/photo-1578986568309-707ef1017f69?w=400&h=250&fit=crop&q=80"
  },
  {
    id: 5,
    nombre: "Enlace Institucional",
    descripcion: "Canal directo para que entes reguladores descarguen evidencias y actúen oportunamente.",
    categoria: "Corporativo",
    imagen: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop&q=80"
  },
  {
    id: 6,
    nombre: "Capacitación Verde",
    descripcion: "Formación técnica y talleres comunitarios sobre normativas y buenas prácticas ambientales.",
    categoria: "Servicio",
    imagen: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=250&fit=crop&q=80"
  }
];

// Genera la plantilla de cada tarjeta
function crearTarjeta(item) {
  return `
    <article class="tarjeta" data-id="${item.id}">
      <img src="${item.imagen}" 
           alt="${item.nombre}" 
           class="tarjeta-img">
      <div class="tarjeta-info">
        <h3 class="tarjeta-nombre">${item.nombre}</h3>
        <p class="tarjeta-desc">${item.descripcion}</p>
        <div class="tarjeta-pie">
          <span class="tarjeta-precio">${item.categoria}</span>
          <button class="btn-accion">Acceder</button>
        </div>
      </div>
    </article>
  `;
}

// Inyectar en el contenedor con ID grid-tarjetas
const gridTarjetas = document.querySelector('#grid-tarjetas');

if (gridTarjetas) {
  gridTarjetas.innerHTML = serviciosEcoVoz.map(crearTarjeta).join('');
}