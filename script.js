// ===== BASE DE DATOS DE PLATOS =====
const platos = [
    {
        id: 1,
        nombre: "Premium Mixed Sashimi",
        descripcion: "A refined selection of salmon, tuna, sea bass, and fresh prawns.",
        precio: 24500,
        categoria: "sashimi",
        emoji: "🐟",
        popular: true
    },
    {
        id: 2,
        nombre: "Roll Dragon",
        descripcion: "Crispy tempura shrimp roll with avocado and our special sauce.",
        precio: 18500,
        categoria: "rolls",
        emoji: "🐉",
        popular: true
    },
    {
        id: 3,
        nombre: "Salmon Sashimi",
        descripcion: "Expertly sliced portions of top-quality Norwegian salmon.",
        precio: 16500,
        categoria: "sashimi",
        emoji: "🍣"
    },
    {
        id: 4,
        nombre: "Shrimp Tempura",
        descripcion: "Crispy jumbo shrimp in classic tempura batter.",
        precio: 14200,
        categoria: "entradas",
        emoji: "🍤"
    }
];

// ===== VARIABLES GLOBALES =====
let carrito = [];
let filtroCategoria = 'todas';
let textoBusqueda = '';

// ===== ELEMENTOS DEL DOM =====
const menuGrid = document.getElementById('menu-grid');
const itemsCarrito = document.getElementById('carrito-items');
const totalPedido = document.getElementById('total-pedido');
const subtotalElement = document.getElementById('subtotal');
const buscador = document.getElementById('buscador');
const filtroBtns = document.querySelectorAll('.filtro-btn');
const limpiarCarritoBtn = document.getElementById('limpiar-carrito');
const hacerPedidoBtn = document.getElementById('hacer-pedido');
const carritoContador = document.querySelector('.carrito-contador');

// ===== FUNCIONES PRINCIPALES =====

// Función para mostrar los platos
function mostrarPlatos() {
    const platosFiltrados = platos.filter(plato => {
        const coincideCategoria = filtroCategoria === 'todas' || plato.categoria === filtroCategoria;
        const coincideBusqueda = plato.nombre.toLowerCase().includes(textoBusqueda.toLowerCase());
        return coincideCategoria && coincideBusqueda;
    });

    menuGrid.innerHTML = '';

    if (platosFiltrados.length === 0) {
        menuGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <h3>No dishes found</h3>
                <p>Try using other search terms</p>
            </div>
        `;
        return;
    }

    platosFiltrados.forEach(plato => {
        const platoCard = document.createElement('div');
        platoCard.className = 'plato-card';
        platoCard.innerHTML = `
            ${plato.popular ? '<span class="badge-popular">🌟 Most Popular</span>' : ''}
            <div class="plato-header">
                <div class="plato-emoji">${plato.emoji}</div>
            </div>
            <div class="plato-info">
                <h3 class="plato-nombre">${plato.nombre}</h3>
                <p class="plato-descripcion">${plato.descripcion}</p>
                <div class="plato-precio">$${plato.precio.toLocaleString()}</div>
                <button class="btn-agregar" onclick="agregarAlCarrito(${plato.id})">
                    🛒 Agregar al Pedido
                </button>
            </div>
        `;
        menuGrid.appendChild(platoCard);
    });
}

// Función para agregar al carrito
function agregarAlCarrito(platoId) {
    const plato = platos.find(p => p.id === platoId);
    const itemExistente = carrito.find(item => item.id === platoId);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            ...plato,
            cantidad: 1
        });
    }

    actualizarCarrito();
    mostrarNotificacion(`¡${plato.nombre} Added! 🎉`);
}

// Función para actualizar el carrito
function actualizarCarrito() {
    itemsCarrito.innerHTML = '';
    let subtotal = 0;

    if (carrito.length === 0) {
        itemsCarrito.innerHTML = `
            <div class="carrito-vacio">
                <p>Your order is empty</p>
                <small>Add some delicious dishes</small>
            </div>
        `;
        totalPedido.textContent = '0';
        subtotalElement.textContent = '0';
        carritoContador.textContent = '0 items';
        return;
    }

    carrito.forEach((item, index) => {
        const itemSubtotal = item.precio * item.cantidad;
        subtotal += itemSubtotal;

        const itemElement = document.createElement('div');
        itemElement.className = 'item-carrito';
        itemElement.innerHTML = `
            <div>
                <strong>${item.nombre}</strong>
                <br>
                <small>$${item.precio.toLocaleString()} x ${item.cantidad}</small>
            </div>
            <div>
                $${itemSubtotal.toLocaleString()}
                <button onclick="eliminarDelCarrito(${index})" style="margin-left: 10px; background: #e74c3c; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">🗑️</button>
            </div>
        `;
        itemsCarrito.appendChild(itemElement);
    });

    const total = subtotal;
    totalPedido.textContent = total.toLocaleString();
    subtotalElement.textContent = subtotal.toLocaleString();
    
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    carritoContador.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
}

// Función para eliminar del carrito
function eliminarDelCarrito(index) {
    if (carrito[index]) {
        const platoNombre = carrito[index].nombre;
        carrito.splice(index, 1);
        actualizarCarrito();
        mostrarNotificacion(`¡${platoNombre} Removed! ❌`);
    }
}

// Función para limpiar carrito
function limpiarCarrito() {
    if (carrito.length === 0) {
        mostrarNotificacion('The cart is already empty 🛒');
        return;
    }
    
    carrito = [];
    actualizarCarrito();
    mostrarNotificacion('Order cleared✨');
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #27ae60;
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        font-weight: 600;
    `;
    notificacion.textContent = mensaje;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}

// ===== EVENT LISTENERS =====

// Filtros por categoría
filtroBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filtroBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroCategoria = btn.dataset.categoria;
        mostrarPlatos();
    });
});

// Búsqueda en tiempo real
buscador.addEventListener('input', (e) => {
    textoBusqueda = e.target.value;
    mostrarPlatos();
});

// Limpiar carrito
limpiarCarritoBtn.addEventListener('click', limpiarCarrito);

// Hacer pedido
hacerPedidoBtn.addEventListener('click', () => {
    if (carrito.length === 0) {
        mostrarNotificacion('Add a few items to your order before checking out🍣');
        return;
    }
    mostrarNotificacion('¡Order received and being prepared! 👨‍🍳');
});

// ===== INICIALIZACIÓN =====

// Iniciar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    mostrarPlatos();
    actualizarCarrito();
});