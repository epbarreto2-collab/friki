// ============================================================
// 1. CONFIGURACIÓN DEL LOCAL Y TARIFAS DE DELIVERY
// ============================================================
const RESTAURANT_CONFIG = {
    name: "FRIKI | Pizza & Food",
    whatsappNumber: "593986652286",
    currency: "$",
    // Coordenadas: Av. Ricardo Durán y José Mejía esq., Cuenca
    storeCoords: {
        lat: -2.92345,
        lng: -79.03585,
        addressLabel: "Av. Ricardo Durán y José Mejía esq."
    }
};

// Configuración del cálculo automático de delivery por distancia
const DELIVERY_CONFIG = {
    baseFee: 1.50,        // Tarifa mínima de arranque (incluye los primeros 2 km)
    includedKm: 2.0,      // Kilómetros cubiertos por la tarifa mínima
    extraPerKm: 0.45      // Costo adicional por cada km extra
};

// ============================================================
// IMÁGENES POR CATEGORÍA Y BEBIDAS ESPECÍFICAS
// ============================================================
const IMG = {
    pizzaEspecial: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
    pizzaHawaiana: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
    pizzaPepperoni: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80",
    pizzaVeggie: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80",
    alitas: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=700&q=80",
    papas: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",
    nachos: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=700&q=80",
    tacos: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=80",
    nuggets: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80",
    panAjo: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f?auto=format&fit=crop&w=700&q=80",
    ensalada: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=700&q=80",
    lasana: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=700&q=80",
    burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
    costillas: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",

    // IMÁGENES ESPECÍFICAS PARA CADA BEBIDA
    jugoNatural: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=700&q=80",
    batidoFruta: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=700&q=80",
    capuchino: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=80",
    cafeAmericano: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80",
    infusionTe: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=700&q=80",
    cervezaCorona: "cerveza-corona.png",
    cervezaCoronaFallback: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?auto=format&fit=crop&w=700&q=80",
    cervezaClub: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Cerveza_Club_Premium_Ecuador.jpg/640px-Cerveza_Club_Premium_Ecuador.jpg",
    cervezaClubFallback: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=700&q=80",
    cervezaArtesanal: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=700&q=80"
};

const SIZES_PREMIUM = [
    { label: "Personal", price: 4.00 },
    { label: "Mini (4 porciones)", price: 10.00 },
    { label: "Mediana (6 porciones)", price: 13.00 },
    { label: "Familiar (8 porciones)", price: 18.00 },
    { label: "Extra Grande (12 porciones)", price: 21.00 }
];

const SIZES_CLASSIC = [
    { label: "Personal", price: 3.50 },
    { label: "Mini (4 porciones)", price: 9.00 },
    { label: "Mediana (6 porciones)", price: 12.00 },
    { label: "Familiar (8 porciones)", price: 16.00 },
    { label: "Extra Grande (12 porciones)", price: 19.00 }
];

// ============================================================
// 2. CATÁLOGO COMPLETO DE FRIKI | PIZZA & FOOD
// ============================================================
const MENU_CATALOG = [
    { id: "pz-especial", name: "PIZZA ESPECIAL", category: "pizzas", tag: "Pizza Premium", description: "Salami + Pepperoni + Jamón + Tocino + Champiñones + Queso Mozzarella.", image: IMG.pizzaEspecial, variants: SIZES_PREMIUM },
    { id: "pz-meatlover", name: "PIZZA MEAT LOVER", category: "pizzas", tag: "Pizza Premium", description: "Salami + Pepperoni + Tocino + Jamón + Salchicha Italiana + Queso Mozzarella.", image: IMG.pizzaPepperoni, variants: SIZES_PREMIUM },
    { id: "pz-chickenbbq", name: "PIZZA CHICKEN BBQ", category: "pizzas", tag: "Pizza Premium", description: "Tocino + Pollo + Cebolla + Salsa BBQ + Queso Mozzarella.", image: IMG.pizzaEspecial, variants: SIZES_PREMIUM },
    { id: "pz-3ing", name: "PIZZA 3 INGREDIENTES A ELECCIÓN", category: "pizzas", tag: "Personalizable", description: "Elige 3 ingredientes (Salame, Pepperoni, Tocino, Jamón, Salchicha italiana, Champiñones, Aceitunas, Elote, Piña, Tomate, Cebolla, Pimiento o Albahaca).", image: IMG.pizzaVeggie, variants: SIZES_PREMIUM },
    { id: "pz-jamon", name: "PIZZA JAMÓN", category: "pizzas", tag: "Variedad", description: "Doble Jamón + Queso Mozzarella.", image: IMG.pizzaHawaiana, variants: SIZES_CLASSIC },
    { id: "pz-pepperoni", name: "PIZZA PEPPERONI", category: "pizzas", tag: "Variedad", description: "Doble Pepperoni + Queso Mozzarella.", image: IMG.pizzaPepperoni, variants: SIZES_CLASSIC },
    { id: "pz-tradicional", name: "PIZZA TRADICIONAL", category: "pizzas", tag: "Variedad", description: "Salami + Pepperoni + Jamón + Queso Mozzarella.", image: IMG.pizzaEspecial, variants: SIZES_CLASSIC },
    { id: "pz-champinones", name: "PIZZA CHAMPIÑONES", category: "pizzas", tag: "Variedad", description: "Salami + Jamón + Champiñones + Queso Mozzarella.", image: IMG.pizzaVeggie, variants: SIZES_CLASSIC },
    { id: "pz-hawaiana", name: "PIZZA HAWAIANA", category: "pizzas", tag: "Variedad", description: "Jamón + Piña + Queso Mozzarella.", image: IMG.pizzaHawaiana, variants: SIZES_CLASSIC },
    { id: "pz-suprema", name: "PIZZA SUPREMA", category: "pizzas", tag: "Variedad", description: "Jamón + Tocino + Pimiento + Tomate + Cebolla + Queso Mozzarella.", image: IMG.pizzaEspecial, variants: SIZES_CLASSIC },
    { id: "pz-ranchera", name: "PIZZA RANCHERA", category: "pizzas", tag: "Variedad", description: "Salami + Chorizo Picante + Pimiento + Cebolla + Queso Mozzarella.", image: IMG.pizzaPepperoni, variants: SIZES_CLASSIC },
    { id: "pz-4estaciones", name: "PIZZA 4 ESTACIONES", category: "pizzas", tag: "Variedad", description: "1/4 Pollo + 1/4 Piña + 1/4 Pepperoni + 1/4 Champiñones + Queso Mozzarella.", image: IMG.pizzaEspecial, variants: SIZES_CLASSIC },
    { id: "pz-pollo", name: "PIZZA POLLO", category: "pizzas", tag: "Variedad", description: "Jamón + Pollo + Queso Mozzarella.", image: IMG.pizzaHawaiana, variants: SIZES_CLASSIC },
    { id: "pz-italiana", name: "PIZZA ITALIANA", category: "pizzas", tag: "Variedad", description: "Jamón + Pepperoni + Pimiento + Queso Mozzarella.", image: IMG.pizzaPepperoni, variants: SIZES_CLASSIC },
    { id: "pz-milanesa", name: "PIZZA MILANESA", category: "pizzas", tag: "Variedad", description: "Jamón + Champiñones + Queso Mozzarella.", image: IMG.pizzaVeggie, variants: SIZES_CLASSIC },
    { id: "pz-romana", name: "PIZZA ROMANA", category: "pizzas", tag: "Variedad", description: "Jamón + Salami + Pimiento + Queso Mozzarella.", image: IMG.pizzaEspecial, variants: SIZES_CLASSIC },
    { id: "pz-campestre", name: "PIZZA CAMPESTRE", category: "pizzas", tag: "Variedad", description: "Jamón + Elote + Champiñones + Cebolla + Queso Mozzarella.", image: IMG.pizzaVeggie, variants: SIZES_CLASSIC },
    { id: "pz-napolitana", name: "PIZZA NAPOLITANA", category: "pizzas", tag: "Variedad", description: "Tomate + Albahaca + Queso Mozzarella.", image: IMG.pizzaVeggie, variants: SIZES_CLASSIC },
    { id: "pz-vegetariana", name: "PIZZA VEGETARIANA", category: "pizzas", tag: "Variedad", description: "Tomate + Pimiento + Cebolla + Aceitunas + Champiñones + Queso Mozzarella.", image: IMG.pizzaVeggie, variants: SIZES_CLASSIC },
    { id: "pz-tropical", name: "PIZZA TROPICAL", category: "pizzas", tag: "Dulce", description: "Piña + Durazno + Cerezas + Pasas + Queso Mozzarella.", image: IMG.pizzaHawaiana, variants: SIZES_CLASSIC },

    // COMBOS
    { id: "cb-extra", name: "EXTRA COMBO", category: "combos", tag: "Combo XL", description: "1 Pizza Extra Grande + 12 Alitas (BBQ o Maracuyá) + Papas Fritas + Gaseosa 1.6 Lt GRATIS.", image: IMG.pizzaEspecial, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 30.99 }, { label: "Otras variedades de pizza", price: 28.99 }] },
    { id: "cb-mega", name: "MEGA COMBO", category: "combos", tag: "Combo XL", description: "1 Pizza Extra Grande + Papas Fritas + Gaseosa 1.6 Lt GRATIS.", image: IMG.pizzaPepperoni, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 22.99 }, { label: "Otras variedades de pizza", price: 20.99 }] },
    { id: "cb-familiar", name: "COMBO FAMILIAR", category: "combos", tag: "Doble Familiar", description: "2 Pizzas Familiares + Papas Fritas o Gaseosa 1.6 Lt GRATIS.", image: IMG.pizzaEspecial, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 34.99 }, { label: "Otras variedades de pizza", price: 30.99 }] },
    { id: "cb-super", name: "SÚPER COMBO", category: "combos", tag: "Combo Familiar", description: "1 Pizza Familiar + 8 Alitas (BBQ o Maracuyá) + Papas Fritas + Gaseosa 1 Lt GRATIS.", image: IMG.alitas, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 24.99 }, { label: "Otras variedades de pizza", price: 22.99 }] },
    { id: "cb-weekend", name: "COMBO WEEKEND", category: "combos", tag: "Combo", description: "1 Pizza Familiar + 1 Pizza Mediana + Gaseosa 1 Lt GRATIS.", image: IMG.pizzaHawaiana, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 29.99 }, { label: "Otras variedades de pizza", price: 26.99 }] },
    { id: "cb-medianas", name: "COMBO DE MEDIANAS", category: "combos", tag: "Combo", description: "2 Pizzas Medianas + Gaseosa 1 Lt GRATIS.", image: IMG.pizzaPepperoni, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 24.99 }, { label: "Otras variedades de pizza", price: 22.99 }] },
    { id: "cb-fresh", name: "COMBO FRESH", category: "combos", tag: "Combo", description: "1 Pizza Mediana + 6 Alitas (BBQ o Maracuyá) + Papas Fritas + Gaseosa 1 Lt GRATIS.", image: IMG.alitas, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 17.99 }, { label: "Otras variedades de pizza", price: 16.99 }] },
    { id: "cb-pelicula", name: "COMBO DE PELÍCULA", category: "combos", tag: "Combo", description: "1 Pizza Mediana + Nachos con Queso + Gaseosa 1 Lt GRATIS.", image: IMG.nachos, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 15.99 }, { label: "Otras variedades de pizza", price: 14.99 }] },
    { id: "cb-duplex", name: "COMBO DUPLEX", category: "combos", tag: "Pizza + Lasaña", description: "1 Pizza Mediana + Lasaña + Gaseosa 1 Lt GRATIS.", image: IMG.lasana, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 18.99 }, { label: "Otras variedades de pizza", price: 17.99 }] },
    { id: "cb-junior", name: "COMBO JUNIOR", category: "combos", tag: "Personal / Dúo", description: "Pizza Mini + 4 Alitas (BBQ o Maracuyá) + Papas + Gaseosa 400 ml GRATIS.", image: IMG.alitas, variants: [{ label: "Especial / Chicken BBQ / Meat Lover", price: 12.99 }, { label: "Otras variedades de pizza", price: 11.99 }] },

    // ENTRADAS Y TACOS
    { id: "ent-panajo", name: "PAN DE AJO (6 UNIDADES)", category: "entradas", tag: "Entrada", description: "Crujiente pan horneado con mantequilla de ajo y hierbas aromáticas.", image: IMG.panAjo, variants: [{ label: "6 unidades", price: 2.99 }] },
    { id: "ent-pansupremo", name: "PAN SUPREMO (6 UNIDADES)", category: "entradas", tag: "Entrada", description: "Pan de ajo gratinado con abundante queso mozzarella fundido.", image: IMG.panAjo, variants: [{ label: "6 unidades", price: 3.50 }] },
    { id: "ent-nuggets", name: "NUGGETS + PAPAS FRITAS (6 UNIDADES)", category: "entradas", tag: "Entrada", description: "Seis nuggets dorados de pechuga de pollo acompañados de papas fritas.", image: IMG.nuggets, variants: [{ label: "Porción", price: 3.99 }] },
    { id: "ent-tacos", name: "TRES TACOS (POLLO, CARNE, SALCHICHA)", category: "entradas", tag: "Tacos", description: "Trío de tacos surtidos de pollo, carne y salchicha con pico de gallo y salsas.", image: IMG.tacos, variants: [{ label: "Orden de 3 tacos", price: 6.50 }] },
    { id: "ent-nachos", name: "NACHOS CON SALSA DE QUESO", category: "entradas", tag: "Nachos", description: "Totopos crujientes bañados en cremosa salsa de queso cheddar caliente.", image: IMG.nachos, variants: [{ label: "Regular", price: 2.99 }, { label: "Doble", price: 3.99 }] },
    { id: "ent-papas-oregano", name: "PAPAS FRITAS CON ORÉGANO", category: "entradas", tag: "Papas", description: "Porción de papas fritas crujientes sazonadas con orégano.", image: IMG.papas, variants: [{ label: "Porción", price: 2.50 }] },
    { id: "ent-papas-cheddar", name: "PAPAS CON QUESO CHEDDAR", category: "entradas", tag: "Papas", description: "Papas fritas cubiertas con salsa de queso cheddar.", image: IMG.papas, variants: [{ label: "Porción", price: 3.50 }] },
    { id: "ent-papas-bacon", name: "PAPAS CHEDDAR & BACON", category: "entradas", tag: "Papas", description: "Papas fritas bañadas en queso cheddar fundido y trocitos crujientes de tocino.", image: IMG.papas, variants: [{ label: "Porción", price: 4.50 }] },
    { id: "ent-cesar", name: "ENSALADA CÉSAR", category: "entradas", tag: "Ensalada", description: "Lechuga fresca, crutones, queso parmesano y aderezo César tradicional.", image: IMG.ensalada, variants: [{ label: "Porción", price: 3.50 }] },

    // ALITAS, LASAÑA, HAMBURGUESAS, COSTILLAS
    { id: "pl-alitas", name: "ALITAS BBQ O MARACUYÁ + PAPAS", category: "alitas-costillas", tag: "Alitas", description: "Jugosas alitas bañadas en salsa BBQ o Maracuyá, acompañadas de papas fritas.", image: IMG.alitas, variants: [{ label: "Combo 1: 4 Alitas + Papas", price: 5.00 }, { label: "Combo 2: 8 Alitas + Papas", price: 8.00 }, { label: "Combo 3: 12 Alitas + Papas", price: 11.00 }] },
    { id: "pl-lasana", name: "LASAÑA AL HORNO (POLLO O CARNE)", category: "alitas-costillas", tag: "Al Horno", description: "Capas de pasta artesanal, salsa boloñesa de carne o pollo y abundante queso gratinado.", image: IMG.lasana, variants: [{ label: "Lasaña de Carne", price: 6.50 }, { label: "Lasaña de Pollo", price: 6.50 }] },
    { id: "pl-burger-clasica", name: "HAMBURGUESA CLÁSICA", category: "alitas-costillas", tag: "Hamburguesa", description: "Carne + Jamón + Queso Cheddar + Tomate + Lechuga + Cebolla.", image: IMG.burger, variants: [{ label: "Sola", price: 3.50 }, { label: "En Combo (Papas Fritas + Gaseosa)", price: 5.25 }] },
    { id: "pl-burger-especial", name: "HAMBURGUESA ESPECIAL", category: "alitas-costillas", tag: "Hamburguesa", description: "Carne + Tocino + Queso Cheddar + Huevo + Tomate + Lechuga + Cebolla.", image: IMG.burger, variants: [{ label: "Sola", price: 4.99 }, { label: "En Combo (Papas Fritas + Gaseosa)", price: 6.50 }] },
    { id: "pl-costillas", name: "COSTILLAS BBQ + PAPAS + SALSAS", category: "alitas-costillas", tag: "Parrilla", description: "Costillas de cerdo glaseadas en salsa BBQ acompañadas de papas fritas y salsas.", image: IMG.costillas, variants: [{ label: "Opción 1: 300 gr de Costillas BBQ", price: 9.50 }, { label: "Opción 2: 500 gr de Costillas BBQ", price: 15.50 }] },

    // BEBIDAS CON IMÁGENES REALES ESPECÍFICAS
    {
        id: "beb-jugo",
        name: "JUGO NATURAL",
        category: "bebidas",
        tag: "Refrescante",
        description: "Jugo natural preparado al momento con fruta fresca (Naranja, Mora, Maracuyá, Naranjilla o Tomate de árbol).",
        image: IMG.jugoNatural,
        variants: [{ label: "Vaso", price: 1.50 }]
    },
    {
        id: "beb-batido",
        name: "BATIDOS",
        category: "bebidas",
        tag: "Bebida Fría",
        description: "Cremoso batido de fruta natural preparado en leche (Fresa, Mora, Guanábana o Durazno).",
        image: IMG.batidoFruta,
        variants: [{ label: "Vaso", price: 2.50 }]
    },
    {
        id: "beb-capuchino",
        name: "CAPUCHINO",
        category: "bebidas",
        tag: "Cafetería",
        description: "Café espresso con leche vaporizada, espuma cremosa y un toque de cacao.",
        image: IMG.capuchino,
        variants: [{ label: "Taza", price: 2.25 }]
    },
    {
        id: "beb-americano",
        name: "CAFÉ AMERICANO",
        category: "bebidas",
        tag: "Cafetería",
        description: "Café pasado aromático recién preparado, servido caliente.",
        image: IMG.cafeAmericano,
        variants: [{ label: "Taza", price: 1.75 }]
    },
    {
        id: "beb-infusion",
        name: "INFUSIÓN",
        category: "bebidas",
        tag: "Cafetería",
        description: "Variedad de aguas aromáticas e infusiones calientes naturales.",
        image: IMG.infusionTe,
        variants: [{ label: "Taza", price: 1.25 }]
    },
    {
        id: "beb-corona",
        name: "CERVEZA CORONA",
        category: "bebidas",
        tag: "Cerveza",
        description: "Botella de cerveza Corona Extra (330 ml) bien fría con limón.",
        image: IMG.cervezaCorona,
        fallbackImage: IMG.cervezaCoronaFallback,
        variants: [{ label: "Personal", price: 3.50 }]
    },
    {
        id: "beb-club",
        name: "CERVEZA CLUB PERSONAL",
        category: "bebidas",
        tag: "Cerveza Nacional",
        description: "Botella de Cerveza Club Premium verde bien fría.",
        image: IMG.cervezaClub,
        fallbackImage: IMG.cervezaClubFallback,
        variants: [{ label: "Personal", price: 3.00 }]
    },
    {
        id: "beb-artesanal",
        name: "CERVEZA ARTESANAL",
        category: "bebidas",
        tag: "Artesanal",
        description: "Cerveza artesanal fría de cuerpo intenso y aroma lupulado (Rubia, Roja o Negra).",
        image: IMG.cervezaArtesanal,
        variants: [
            { label: "Rubia (Golden Ale)", price: 4.00 },
            { label: "Roja (Red Ale)", price: 4.00 },
            { label: "Negra (Stout)", price: 4.00 }
        ]
    }
];

// ============================================================
// 3. ESTADO DEL CARRITO, MAPA DE DELIVERY Y PAGO POSTERIOR
// ============================================================
let cart = [];
let currentCategory = "todos";
let searchQuery = "";

let map = null;
let storeMarker = null;
let customerMarker = null;
let routeLine = null;
let customerCoords = null;
let deliveryDistanceKm = 0;
let deliveryFee = 0;
let lastConfirmedOrder = null;

document.addEventListener("DOMContentLoaded", () => {
    renderMenu();
    setupEvents();
    updateCartUI();
});

function renderMenu() {
    const grid = document.getElementById("menu-grid");
    const filtered = MENU_CATALOG.filter(item => {
        const matchCat = currentCategory === "todos" || item.category === currentCategory;
        const matchText = item.name.toLowerCase().includes(searchQuery) ||
                          item.description.toLowerCase().includes(searchQuery);
        return matchCat && matchText;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #ccc; padding: 2rem;">No encontramos productos con esa búsqueda.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(item => {
        const firstPrice = item.variants[0].price.toFixed(2);
        const descFormatted = item.description.replace(/GRATIS/g, '<span class="gratis-highlight">GRATIS</span>');
        const optionsHtml = item.variants.map((v, idx) =>
            `<option value="${idx}">${v.label} - $${v.price.toFixed(2)}</option>`
        ).join("");
        const fallbackAttr = item.fallbackImage ? `onerror="this.onerror=null;this.src='${item.fallbackImage}';"` : "";

        return `
        <article class="menu-card">
            <div class="card-img-wrap">
                <img src="${item.image}" alt="${item.name}" loading="lazy" ${fallbackAttr}>
                <span class="card-tag">${item.tag}</span>
            </div>
            <div class="card-body">
                <h3 class="card-title">${item.name}</h3>
                <p class="card-desc">${descFormatted}</p>
                <div class="variant-row">
                    <select class="variant-select" id="sel-${item.id}" onchange="updateCardPrice('${item.id}')">
                        ${optionsHtml}
                    </select>
                    <span class="price-pill" id="price-${item.id}">$${firstPrice}</span>
                </div>
                <button class="add-btn" onclick="addToCart('${item.id}')">+ Agregar al Pedido</button>
            </div>
        </article>
        `;
    }).join("");
}

window.updateCardPrice = function(itemId) {
    const item = MENU_CATALOG.find(i => i.id === itemId);
    const select = document.getElementById(`sel-${itemId}`);
    const priceEl = document.getElementById(`price-${itemId}`);
    const variant = item.variants[parseInt(select.value, 10)];
    priceEl.textContent = `$${variant.price.toFixed(2)}`;
};

window.addToCart = function(itemId) {
    const item = MENU_CATALOG.find(i => i.id === itemId);
    const select = document.getElementById(`sel-${itemId}`);
    const variantIdx = parseInt(select.value, 10);
    const variant = item.variants[variantIdx];
    const cartKey = `${itemId}__${variantIdx}`;

    const existing = cart.find(c => c.key === cartKey);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            key: cartKey,
            name: item.name,
            variantLabel: variant.label,
            price: variant.price,
            qty: 1
        });
    }
    updateCartUI();
};

window.changeQty = function(cartKey, delta) {
    const idx = cart.findIndex(c => c.key === cartKey);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
    }
    updateCartUI();
};

function clearCart() {
    cart = [];
    lastConfirmedOrder = null;
    document.getElementById("cart-step-payment").classList.add("hidden");
    document.getElementById("cart-step-order").classList.remove("hidden");
    document.getElementById("cart-footer-order").classList.remove("hidden");
    updateCartUI();
}

// ============================================================
// MAPA INTERACTIVO (LEAFLET)
// ============================================================
function initDeliveryMap() {
    if (map) {
        setTimeout(() => map.invalidateSize(), 250);
        return;
    }

    const storeLat = RESTAURANT_CONFIG.storeCoords.lat;
    const storeLng = RESTAURANT_CONFIG.storeCoords.lng;

    map = L.map("delivery-map").setView([storeLat, storeLng], 14);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap"
    }).addTo(map);

    const storeIcon = L.divIcon({
        className: "custom-pin",
        html: `<div style="background:#8B0000;color:#FAF5DF;font-weight:800;padding:4px 8px;border-radius:12px;border:2px solid #FAF5DF;font-size:11px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.6);">🍕 FRIKI</div>`,
        iconSize: [60, 26],
        iconAnchor: [30, 13]
    });

    storeMarker = L.marker([storeLat, storeLng], { icon: storeIcon })
        .addTo(map)
        .bindPopup(`<strong>${RESTAURANT_CONFIG.name}</strong><br>${RESTAURANT_CONFIG.storeCoords.addressLabel}`);

    map.on("click", (e) => {
        setCustomerLocation(e.latlng.lat, e.latlng.lng);
    });
}

function setCustomerLocation(lat, lng) {
    customerCoords = { lat, lng };
    const storeLat = RESTAURANT_CONFIG.storeCoords.lat;
    const storeLng = RESTAURANT_CONFIG.storeCoords.lng;

    const customerIcon = L.divIcon({
        className: "custom-pin",
        html: `<div style="background:#ffb703;color:#111;font-weight:800;padding:4px 8px;border-radius:12px;border:2px solid #111;font-size:11px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.6);">🏠 Entregar aquí</div>`,
        iconSize: [105, 26],
        iconAnchor: [52, 13]
    });

    if (!customerMarker) {
        customerMarker = L.marker([lat, lng], { icon: customerIcon, draggable: true }).addTo(map);
        customerMarker.on("dragend", (ev) => {
            const pos = ev.target.getLatLng();
            setCustomerLocation(pos.lat, pos.lng);
        });
    } else {
        customerMarker.setLatLng([lat, lng]);
    }

    if (routeLine) {
        map.removeLayer(routeLine);
    }
    routeLine = L.polyline([[storeLat, storeLng], [lat, lng]], {
        color: "#ffb703",
        weight: 3,
        dashArray: "6, 8"
    }).addTo(map);

    const bounds = L.latLngBounds([[storeLat, storeLng], [lat, lng]]);
    map.fitBounds(bounds, { padding: [35, 35] });

    calculateDeliveryCost();
}

function calculateDeliveryCost() {
    const orderType = document.getElementById("order-type").value;
    const infoBox = document.getElementById("distance-info");

    if (orderType !== "delivery") {
        deliveryDistanceKm = 0;
        deliveryFee = 0;
        updateCartUI();
        return;
    }

    if (!customerCoords) {
        deliveryDistanceKm = 0;
        deliveryFee = 0;
        infoBox.innerHTML = `Toca en el mapa o pulsa <strong>"Usar mi GPS"</strong> para calcular el costo de envío.`;
        updateCartUI();
        return;
    }

    const R = 6371;
    const dLat = (customerCoords.lat - RESTAURANT_CONFIG.storeCoords.lat) * Math.PI / 180;
    const dLon = (customerCoords.lng - RESTAURANT_CONFIG.storeCoords.lng) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(RESTAURANT_CONFIG.storeCoords.lat * Math.PI / 180) *
              Math.cos(customerCoords.lat * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const straightKm = R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

    deliveryDistanceKm = Math.max(0.4, +(straightKm * 1.25).toFixed(2));

    if (deliveryDistanceKm <= DELIVERY_CONFIG.includedKm) {
        deliveryFee = DELIVERY_CONFIG.baseFee;
    } else {
        const extraKm = deliveryDistanceKm - DELIVERY_CONFIG.includedKm;
        deliveryFee = +(DELIVERY_CONFIG.baseFee + (extraKm * DELIVERY_CONFIG.extraPerKm)).toFixed(2);
    }

    infoBox.innerHTML = `📏 Distancia estimada: <strong>${deliveryDistanceKm} km</strong> • Tarifa delivery: <strong>$${deliveryFee.toFixed(2)}</strong>`;
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById("cart-items");
    const badge = document.getElementById("cart-count");
    const clearBtn = document.getElementById("clear-cart-btn");
    const subtotalEl = document.getElementById("cart-subtotal-price");
    const deliveryEl = document.getElementById("cart-delivery-price");
    const kmLabelEl = document.getElementById("delivery-km-label");
    const totalEl = document.getElementById("cart-total-price");
    const confirmBtn = document.getElementById("confirm-order-btn");
    const orderType = document.getElementById("order-type").value;

    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const activeDeliveryFee = (orderType === "delivery" && cart.length > 0) ? deliveryFee : 0;
    const grandTotal = subtotal + activeDeliveryFee;

    badge.textContent = totalQty;
    clearBtn.classList.toggle("hidden", cart.length === 0);
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    deliveryEl.textContent = orderType === "delivery"
        ? (customerCoords ? `$${activeDeliveryFee.toFixed(2)}` : "Falta mapa")
        : "$0.00";
    kmLabelEl.textContent = orderType === "delivery"
        ? (customerCoords ? `${deliveryDistanceKm} km` : "sin ubicar")
        : "retiro/local";
    totalEl.textContent = `$${grandTotal.toFixed(2)}`;

    confirmBtn.disabled = cart.length === 0;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:#aaa; margin-top:1.5rem;">Aún no has agregado productos a tu pedido.</p>`;
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <small>${item.variantLabel}</small>
                <span>$${(item.price * item.qty).toFixed(2)}</span>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty('${item.key}', -1)">-</button>
                <strong>${item.qty}</strong>
                <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
            </div>
        </div>
    `).join("");
}

// ============================================================
// 4. EVENTOS Y FLUJO DE CONFIRMACIÓN + PAGO POSTERIOR
// ============================================================
function setupEvents() {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.dataset.category;
            renderMenu();
        });
    });

    document.getElementById("search-input").addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderMenu();
    });

    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");
    const toggleCart = (show) => {
        drawer.classList.toggle("open", show);
        overlay.classList.toggle("open", show);
        if (show && document.getElementById("order-type").value === "delivery") {
            initDeliveryMap();
        }
    };

    document.getElementById("open-cart-btn").addEventListener("click", () => toggleCart(true));
    document.getElementById("close-cart-btn").addEventListener("click", () => toggleCart(false));
    overlay.addEventListener("click", () => toggleCart(false));

    document.getElementById("clear-cart-btn").addEventListener("click", () => {
        if (cart.length > 0 && confirm("¿Deseas vaciar todos los productos de tu pedido?")) {
            clearCart();
        }
    });

    document.getElementById("order-type").addEventListener("change", (e) => {
        const mapSection = document.getElementById("delivery-map-section");
        if (e.target.value === "delivery") {
            mapSection.classList.remove("hidden");
            initDeliveryMap();
            calculateDeliveryCost();
        } else {
            mapSection.classList.add("hidden");
            calculateDeliveryCost();
        }
    });

    document.getElementById("locate-me-btn").addEventListener("click", () => {
        const btn = document.getElementById("locate-me-btn");
        if (!navigator.geolocation) {
            alert("Tu navegador no soporta GPS. Toca directamente en el mapa para marcar tu casa.");
            return;
        }
        btn.textContent = "⏳ Ubicando...";
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                btn.textContent = "📡 Ubicación lista";
                setCustomerLocation(pos.coords.latitude, pos.coords.longitude);
            },
            () => {
                btn.textContent = "📡 Usar mi GPS";
                alert("No pudimos acceder a tu GPS. Por favor toca directamente en el mapa el lugar de entrega.");
            },
            { enableHighAccuracy: true, timeout: 8000 }
        );
    });

    document.getElementById("confirm-order-btn").addEventListener("click", () => {
        if (cart.length === 0) return;

        const orderType = document.getElementById("order-type").value;
        const customerName = document.getElementById("customer-name").value.trim() || "Cliente Web";
        const note = document.getElementById("customer-note").value.trim();

        if (orderType === "delivery" && !customerCoords) {
            alert("Por favor marca tu punto de entrega en el mapa o pulsa 'Usar mi GPS' para estimar el envío.");
            return;
        }

        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        const finalDelivery = orderType === "delivery" ? deliveryFee : 0;
        const total = subtotal + finalDelivery;
        const orderCode = `FRIKI-${Math.floor(1000 + Math.random() * 9000)}`;

        lastConfirmedOrder = {
            code: orderCode,
            customerName,
            orderType,
            note,
            items: [...cart],
            subtotal,
            deliveryFee: finalDelivery,
            distanceKm: deliveryDistanceKm,
            coords: customerCoords ? { ...customerCoords } : null,
            total
        };

        document.getElementById("generated-order-id").textContent = `#${orderCode}`;
        document.getElementById("final-pay-amount").textContent = `$${total.toFixed(2)}`;

        document.getElementById("cart-step-order").classList.add("hidden");
        document.getElementById("cart-footer-order").classList.add("hidden");
        document.getElementById("cart-step-payment").classList.remove("hidden");
    });

    document.getElementById("send-whatsapp-btn").addEventListener("click", () => {
        if (!lastConfirmedOrder) return;
        sendOrderWhatsApp(lastConfirmedOrder, null);
    });

    document.querySelectorAll('input[name="pay-method"]').forEach(radio => {
        radio.addEventListener("change", (e) => {
            const bankBox = document.getElementById("bank-details-box");
            if (e.target.value === "Transferencia Bancaria") {
                bankBox.classList.remove("hidden");
            } else {
                bankBox.classList.add("hidden");
            }
        });
    });

    document.getElementById("copy-bank-btn").addEventListener("click", () => {
        const text = document.getElementById("bank-account-text").textContent;
        navigator.clipboard.writeText(text);
        const btn = document.getElementById("copy-bank-btn");
        btn.textContent = "✅ ¡Copiado!";
        setTimeout(() => btn.textContent = "📋 Copiar datos de cuenta", 2500);
    });

    document.getElementById("notify-payment-btn").addEventListener("click", () => {
        if (!lastConfirmedOrder) return;
        const selectedPay = document.querySelector('input[name="pay-method"]:checked').value;
        sendOrderWhatsApp(lastConfirmedOrder, selectedPay);
    });

    document.getElementById("back-to-order-btn").addEventListener("click", () => {
        document.getElementById("cart-step-payment").classList.add("hidden");
        document.getElementById("cart-step-order").classList.remove("hidden");
        document.getElementById("cart-footer-order").classList.remove("hidden");
        if (document.getElementById("order-type").value === "delivery") {
            initDeliveryMap();
        }
    });

    document.getElementById("reservation-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("res-name").value;
        const date = document.getElementById("res-date").value;
        const time = document.getElementById("res-time").value;
        const guests = document.getElementById("res-guests").value;

        let msg = `*📅 RESERVA DE MESA - FRIKI | PIZZA & FOOD*\n\n`;
        msg += `*Nombre:* ${name}\n`;
        msg += `*Fecha:* ${date}\n`;
        msg += `*Hora:* ${time}\n`;
        msg += `*Personas:* ${guests}\n`;

        window.open(`https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
    });
}

function sendOrderWhatsApp(order, paymentMethod) {
    let msg = `*🍕 PEDIDO #${order.code} - FRIKI | PIZZA & FOOD*\n\n`;
    msg += `*Cliente:* ${order.customerName}\n`;
    msg += `*Entrega:* ${order.orderType === "delivery" ? "A Domicilio (Delivery)" : order.orderType === "retiro" ? "Retiro en Local" : "Comer en Restaurante"}\n\n`;

    order.items.forEach(item => {
        msg += `• *${item.qty}x ${item.name}* (${item.variantLabel}) — $${(item.price * item.qty).toFixed(2)}\n`;
    });

    msg += `\n*Subtotal:* $${order.subtotal.toFixed(2)}`;
    if (order.orderType === "delivery") {
        msg += `\n*Envío estimado (${order.distanceKm} km):* $${order.deliveryFee.toFixed(2)}`;
    }
    msg += `\n*TOTAL ESTIMADO:* $${order.total.toFixed(2)}\n`;

    if (order.note) {
        msg += `*Referencia / Notas:* ${order.note}\n`;
    }
    if (order.coords) {
        msg += `*📍 Ubicación exacta en mapa:* https://www.google.com/maps?q=${order.coords.lat},${order.coords.lng}\n`;
    }
    if (paymentMethod) {
        msg += `\n*💳 Método de pago elegido:* ${paymentMethod}\n`;
    }

    window.open(`https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}