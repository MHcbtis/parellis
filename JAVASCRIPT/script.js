/* --- BASE DE DATOS DE PRODUCTOS --- */
const productosDB = [
    { id: 101, nombre: 'GUITARRA FENDER STRATOCASTER HSS', precio: 24350, categoria: 'CUERDAS' },
    { id: 102, nombre: 'GIBSON LES PAUL', precio: 58950, categoria: 'CUERDAS' },
    { id: 103, nombre: 'GUITARRA ACUSTICA TAYLOR MG300', precio: 25500, categoria: 'CUERDAS' },
    { id: 104, nombre: 'BAJO FEDER PLAYER BASS', precio: 15000, categoria: 'CUERDAS' },
    { id: 105, nombre: 'VIOLIN AMATI', precio: 24350, categoria: 'CUERDAS' },
    { id: 106, nombre: 'BAJO ACUSTICO BAMBOO', precio: 7500, categoria: 'CUERDAS' },
    { id: 107, nombre: 'CONTRABAJO SCOTT CAO', precio: 47900, categoria: 'CUERDAS' },
    { id: 108, nombre: 'CELLO GUARNERI', precio: 60500, categoria: 'CUERDAS' },
    { id: 201, nombre: 'FLAUTA TRANSVERSAL YAMAHA', precio: 10000, categoria: 'ALIENTOS' },
    { id: 202, nombre: 'SAXOFON TENOR YAMAHA', precio: 19590, categoria: 'ALIENTOS' },
    { id: 203, nombre: 'CLARINETE BUFFET CRAMPON', precio: 60890, categoria: 'ALIENTOS' },
    { id: 204, nombre: 'TROMPETA ADAMS', precio: 55600, categoria: 'ALIENTOS' },
    { id: 205, nombre: 'TRAMBON GETZAN', precio: 73500, categoria: 'ALIENTOS' },
    { id: 206, nombre: 'OBOE FOX', precio: 100350, categoria: 'ALIENTOS' },
    { id: 207, nombre: 'TUBA YAMAHA', precio: 40900, categoria: 'ALIENTOS' },
    { id: 208, nombre: 'FAGOT HECKEL', precio: 734999, categoria: 'ALIENTOS' },
    { id: 301, nombre: 'DONNER DP-10 TECLADO PLEGABLE', precio: 5840, categoria: 'TECLADOS' },
    { id: 302, nombre: 'TECLADO YAMAHA', precio: 6925, categoria: 'TECLADOS' },
    { id: 303, nombre: 'YAMAHA P-143B PIANO DIGITAL', precio: 13199, categoria: 'TECLADOS' },
    { id: 304, nombre: 'CASIO CELVIANO AP-270BK', precio: 27299, categoria: 'TECLADOS' },
    { id: 305, nombre: 'NORD PIANO 6', precio: 78897, categoria: 'TECLADOS' },
    { id: 306, nombre: 'CASIO CELVIANO GP-510BP GRAND HYBRID', precio: 137711, categoria: 'TECLADOS' },
    { id: 307, nombre: 'MOOG MODEL 10 (EDICION LIMITADA)', precio: 329000, categoria: 'TECLADOS' },
    { id: 308, nombre: 'BUCHLA 200E - SYSTEM 7', precio: 500000, categoria: 'TECLADOS' },
    { id: 401, nombre: 'CAJON PERUANO STUDIO', precio: 1800, categoria: 'PERCUSIONES' },
    { id: 402, nombre: 'BONGOS SERIE MATADOR', precio: 5200, categoria: 'PERCUSIONES' },
    { id: 403, nombre: 'TIMBALES TITO PUENTE', precio: 14500, categoria: 'PERCUSIONES' },
    { id: 404, nombre: 'SET DE CONGAS GALAXY', precio: 28900, categoria: 'PERCUSIONES' },
    { id: 405, nombre: 'BATERIA YAMAHA STAGE', precio: 45000, categoria: 'PERCUSIONES' },
    { id: 406, nombre: 'VIBRAFONO CONCIERTO', precio: 120000, categoria: 'PERCUSIONES' },
    { id: 407, nombre: 'MARIMBA SINFONICA 5.0', precio: 290000, categoria: 'PERCUSIONES' },
    { id: 408, nombre: 'DW COLLECTORS EXOTIC', precio: 500000, categoria: 'PERCUSIONES' },
];

/* --- ESTADO GLOBAL DEL CARRITO --- */
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

/* --- FUNCIONES DEL CARRITO --- */
function agregarAlCarrito(id) {
    const producto = productosDB.find(p => p.id === id);
    if (producto) {
        const enCarrito = carrito.find(p => p.id === id);
        if (enCarrito) {
            enCarrito.cantidad++;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }
        guardarCarrito();
        alert('PRODUCTO AGREGADO: ' + producto.nombre);
        actualizarContador();
    } else {
        console.error("Producto no encontrado ID: " + id);
    }
}

function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function mostrarCarrito() {
    const itemsCarrito = document.getElementById('itemsCarrito');
    const totalElement = document.getElementById('total');
    
    if (!itemsCarrito) return; 

    itemsCarrito.innerHTML = '';
    let total = 0;

    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.nombre}</td>
            <td>$${item.precio.toLocaleString()}</td>
            <td>
                <button onclick="cambiarCantidad(${index}, -1)">-</button>
                ${item.cantidad}
                <button onclick="cambiarCantidad(${index}, 1)">+</button>
            </td>
            <td>$${subtotal.toLocaleString()}</td>
            <td><button onclick="eliminarItem(${index})" class="btn-eliminar" style="background-color: red; color: white;">X</button></td>
        `;
        itemsCarrito.appendChild(row);
    });

    if(totalElement) {
        totalElement.innerText = total.toLocaleString();
    }
}

function cambiarCantidad(index, delta) {
    carrito[index].cantidad += delta;
    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }
    guardarCarrito();
    mostrarCarrito();
    actualizarContador();
}

function eliminarItem(index) {
    carrito.splice(index, 1);
    guardarCarrito();
    mostrarCarrito();
    actualizarContador();
}

function actualizarContador() {
    console.log("Items en carrito:", carrito.length);
}

/* --- FUNCIONES DE INTERFAZ Y UTILIDADES --- */
function dibujarCanvas() {
    const canvas = document.getElementById('miCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'darkslategray';
        ctx.fillRect(10, 10, 130, 80);
        ctx.fillStyle = 'white';
        ctx.font = '20px Arial';
        ctx.fillText('MÚSICA', 40, 55);
    }
}

function resaltarTexto() {
    const textos = document.querySelectorAll('p');
    textos.forEach(texto => {
        texto.classList.toggle('texto-resaltado');
    });
}

function toggleMenu() {
    const menu = document.getElementById('menu-principal');
    menu.classList.toggle('activo');
}

/* --- LOGICA DEL CARRUSEL --- */
let currentSlide = 0;
let slides; 
let totalSlides = 0;

const showSlide = (index) => {
    if (!slides) return;
    const offset = -index * 100;
    slides.style.transform = `translateX(${offset}%)`;
};

/* --- INICIALIZACION Y EVENTOS --- */
document.addEventListener('DOMContentLoaded', () => {

    // INICIALIZACION CARRUSEL
    slides = document.querySelector('.slides');
    if (slides) {
        totalSlides = slides.children.length;

        const prevBtn = document.getElementById('prev');
        const nextBtn = document.getElementById('next');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (totalSlides === 0) return;
                currentSlide = (currentSlide > 0) ? currentSlide - 1 : totalSlides - 1;
                showSlide(currentSlide);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (totalSlides === 0) return;
                currentSlide = (currentSlide < totalSlides - 1) ? currentSlide + 1 : 0;
                showSlide(currentSlide);
            });
        }
        showSlide(currentSlide); 
    }
    
    // INICIALIZACION GENERAL
    mostrarCarrito();
    dibujarCanvas();
    
    // EVENTO COMPRA
    const btnVaciar = document.getElementById('comprarCarrito');
    if (btnVaciar) {
        btnVaciar.addEventListener('click', () => {
            if(confirm("CONFIRMAR LA COMPRA")) {
                carrito = [];
                guardarCarrito();
                mostrarCarrito();
                actualizarContador();
            }
        });
    }

    // DIALOGO BIENVENIDA
    const dialog = document.getElementById('infoDialog');
    if(dialog) {
        dialog.showModal(); 
    }
});
