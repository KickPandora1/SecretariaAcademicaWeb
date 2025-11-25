/* =============================================================
   1. DATOS (La información de tu sitio)
   ============================================================= */

// Aquí están tus 3 tarjetas principales. 
// Nota: Usamos las descripciones exactas de tu diseño original.
const dataServices = [
    { 
        id: "estudiantes",
        title: "Estudiantes", 
        desc: "Trámites, horarios, guías y servicios académicos.", 
        link: "estudiantes.html",
        // Si quieres iconos específicos, puedes cambiarlos aquí, 
        // pero por ahora usaremos texto grande como en tu diseño original.
    },
    { 
        id: "docentes",
        title: "Docentes", 
        desc: "Recursos, formatos administrativos y apoyo a la docencia.", 
        link: "docentes.html",
    },
    { 
        id: "guias",
        title: "Guías y Recursos", 
        desc: "Manuales de Moodle, Teams, correo y bibliotecas.", 
        link: "guias.html", 
    }
];

// Aquí están tus noticias para el Carrusel
const dataNews = [
    { 
        title: "¡Proceso de Reinscripción Abierto!", 
        text: "Consulta las fechas y requisitos para el próximo periodo.", 
        // Asegúrate de que esta ruta sea correcta en tu carpeta
        img: "assets/images/slide-1.png",
        active: true 
    },
    { 
        title: "Nueva Convocatoria de Titulación", 
        text: "Conoce las modalidades y fechas de registro disponibles.", 
        img: "assets/images/slide-2.png",
        active: false 
    },
    { 
        title: "Semana de Exámenes Parciales", 
        text: "Revisa el calendario de exámenes de tu carrera.", 
        img: "assets/images/slide-3.png",
        active: false 
    }
];

/* =============================================================
   2. FUNCIONES DE RENDERIZADO (Dibujar el HTML)
   ============================================================= */

// Renderizar NAVBAR (Menú)
function renderNavbar() {
    const navContainer = document.getElementById('navbar-container');
    if(!navContainer) return; // Protección por si no existe el div

    navContainer.innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div class="container">
            <a class="navbar-brand" href="index.html">
                <img src="assets/images/logo-fcc.png" alt="Logo FCC" style="height: 40px;"> 
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="mainNav">
                <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                    <li class="nav-item"><a class="nav-link active" href="index.html">Inicio</a></li>
                    <li class="nav-item"><a class="nav-link" href="estudiantes.html">Estudiantes</a></li>
                    <li class="nav-item"><a class="nav-link" href="docentes.html">Docentes</a></li>
                    <li class="nav-item"><a class="nav-link" href="guias.html">Guías y Recursos</a></li>
                    <li class="nav-item"><a class="nav-link" href="directorio.html">Directorio</a></li>
                    <li class="nav-item"><a class="nav-link" href="contacto.html">Contacto</a></li>
                </ul>
            </div>
        </div>
    </nav>`;
}

// Renderizar FOOTER
function renderFooter() {
    const footerContainer = document.getElementById('footer-container');
    if(!footerContainer) return;

    footerContainer.innerHTML = `
    <footer class="bg-dark text-white pt-5 pb-4 mt-auto">
        <div class="container text-center text-md-start">
            <div class="row">
                <div class="col-md-4 mx-auto mt-3">
                    <h5 class="text-uppercase mb-4 fw-bold">Facultad de Cs. de la Computación</h5>
                    <p>Ciudad Universitaria, Puebla.</p>
                </div>
                <div class="col-md-4 mx-auto mt-3">
                    <h5 class="text-uppercase mb-4 fw-bold">Enlaces Rápidos</h5>
                    <p><a href="#" class="text-white text-decoration-none">Autoservicios</a></p>
                    <p><a href="#" class="text-white text-decoration-none">CUA (Profesores)</a></p>
                </div>
            </div>
            <div class="text-center p-3 mt-4" style="background-color: rgba(0, 0, 0, 0.2);">
                © 2025 Benemérita Universidad Autónoma de Puebla
            </div>
        </div>
    </footer>`;
}

// Renderizar SERVICIOS (Las tarjetas grandes) - AQUÍ ESTABA EL PROBLEMA
function renderServices(filterText = "") {
    const grid = document.getElementById('services-grid');
    if(!grid) return;

    grid.innerHTML = ""; // Limpiamos antes de dibujar

    // Filtramos los datos
    const filteredData = dataServices.filter(item => 
        item.title.toLowerCase().includes(filterText) || 
        item.desc.toLowerCase().includes(filterText)
    );

    // Si no hay resultados
    if (filteredData.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center text-muted py-5">
            <h3>No encontramos resultados para "${filterText}"</h3>
            <p>Intenta con "Estudiantes" o "Docentes"</p>
        </div>`;
        return;
    }

    // Dibujamos las tarjetas usando TU estructura HTML original
    filteredData.forEach(item => {
        // Determinamos el tamaño de la columna según el diseño original
        // Estudiantes y Docentes eran col-lg-4, Guías era col-lg-4
        // Usaremos col-lg-4 para que queden 3 en fila como en tu foto 1
        
        const cardHTML = `
        <div class="col-lg-4 col-md-6 fade-in">
            <a href="${item.link}" class="text-decoration-none">
                <div class="card h-100 text-center shadow-sm card-blade">
                    <div class="card-body p-4">
                        <h3 class="card-title h4 mt-3">${item.title}</h3>
                        <p class="card-text text-muted">${item.desc}</p>
                    </div>
                </div>
            </a>
        </div>`;
        
        grid.innerHTML += cardHTML;
    });
}

// Renderizar NOTICIAS (Carrusel)
function renderNews() {
    const indicators = document.getElementById('carousel-indicators');
    const inner = document.getElementById('carousel-inner');
    
    if(!indicators || !inner) return;

    indicators.innerHTML = "";
    inner.innerHTML = "";

    dataNews.forEach((news, index) => {
        // Crear botones indicadores
        const activeClass = index === 0 ? "active" : "";
        const indicatorBtn = `<button type="button" data-bs-target="#newsCarousel" data-bs-slide-to="${index}" class="${activeClass}" aria-label="Slide ${index + 1}"></button>`;
        indicators.innerHTML += indicatorBtn;

        // Crear slides
        // Nota: Agregamos style="object-fit: cover;" para que no se deformen
        const slideHTML = `
        <div class="carousel-item ${activeClass}">
            <img src="${news.img}" class="d-block w-100" alt="${news.title}" style="min-height: 300px; object-fit: cover;">
            <div class="carousel-caption d-none d-md-block" style="background: rgba(0,0,0,0.5); border-radius: 10px;">
                <h5>${news.title}</h5>
                <p>${news.text}</p>
            </div>
        </div>`;
        inner.innerHTML += slideHTML;
    });
}

/* =============================================================
   3. EVENTOS Y LÓGICA (Buscador y Tema)
   ============================================================= */

// Modo Oscuro
const themeToggle = document.getElementById('theme-toggle');
if(themeToggle) {
    themeToggle.addEventListener('click', () => {
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-bs-theme', newTheme);
        
        const controls = document.getElementById('controls-panel');
        if(newTheme === 'dark') {
            if(controls) {
                controls.classList.remove('bg-white');
                controls.classList.add('bg-dark', 'border-secondary');
            }
            themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i> Modo Claro';
        } else {
            if(controls) {
                controls.classList.add('bg-white');
                controls.classList.remove('bg-dark', 'border-secondary');
            }
            themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i> Modo Oscuro';
        }
    });
}

// Buscador en Tiempo Real
const searchInput = document.getElementById('search-input');
if(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const text = e.target.value.toLowerCase();
        renderServices(text);
    });
}

/* =============================================================
   4. INICIALIZACIÓN (Arrancar todo al cargar)
   ============================================================= */
document.addEventListener('DOMContentLoaded', () => {
    console.log("Iniciando aplicación...");
    renderNavbar();
    renderFooter();
    renderServices(); // Carga todas las tarjetas al inicio
    renderNews();
});