const contenedorPostres = document.getElementById('lista-postres');
let todosLosPostres = []; 
let carrito = []; 

const inputFiltroNombre = document.getElementById('filtro-nombre');
const inputPrecioMin = document.getElementById('precio-min');
const inputPrecioMax = document.getElementById('precio-max');

async function cargarMenu() {
  try {
    const respuesta = await fetch('data.json');
    todosLosPostres = await respuesta.json(); 
    dibujarTarjetas(todosLosPostres); 
  } catch (error) {
    console.error("Hubo un error cargando el menú:", error);
  }
}


function dibujarTarjetas(postres) {
  let htmlCafeteria = '';

  for (let i = 0; i < postres.length; i++) {
    let postre = postres[i]; 
    
    
    let itemEnCarrito = carrito.find((item) => item.name === postre.name);
    let cantidad = itemEnCarrito ? itemEnCarrito.cantidad : 0; 

    let botonHTML = '';
    
    
    if (cantidad === 0) {
      botonHTML = `
        <button onclick="window.agregarAlCarrito('${postre.name}')" class="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white px-6 py-2 rounded-full border border-stone-300 font-semibold text-sm text-stone-800 hover:text-orange-700 hover:border-orange-700 hover:shadow-md transition-all duration-300 min-w-[150px] justify-center z-10 group/btn">
          <span class="text-orange-700 text-base transform group-hover/btn:scale-125 group-hover/btn:-rotate-12 transition-transform duration-300">🛒</span>
          AGREGAR
        </button>
      `;
    } 
    
    else {
      botonHTML = `
        <div class="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center justify-between bg-[#C73B0F] px-4 py-2 rounded-full border border-[#C73B0F] font-semibold text-sm text-white min-w-[150px] z-10 shadow-md">
          <button onclick="window.decrementar('${postre.name}')" class="w-5 h-5 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#C73B0F] transition-colors">
            <span class="text-lg leading-none mb-1">-</span>
          </button>
          <span class="text-base">${cantidad}</span>
          <button onclick="window.incrementar('${postre.name}')" class="w-5 h-5 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#C73B0F] transition-colors">
            <span class="text-lg leading-none mb-1">+</span>
          </button>
        </div>
      `;
    }

    htmlCafeteria += `
      <article class="w-full max-w-[250px] font-sans mx-auto group cursor-pointer">
        <div class="relative mb-8 transform transition-all duration-500 group-hover:-translate-y-2">
          
          <div class="rounded-lg overflow-hidden shadow-sm group-hover:shadow-xl transition-shadow duration-500 ${cantidad > 0 ? 'border-2 border-[#C73B0F]' : 'border-2 border-transparent'}">
            <img src="${postre.image.desktop}" alt="${postre.name}" class="w-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
          
          ${botonHTML}
        </div>

        <div class="text-left mt-3">
          <p class="text-[11px] text-stone-400 font-bold tracking-widest uppercase mb-1">${postre.category}</p>
          <h3 class="text-stone-800 font-bold text-base">${postre.name}</h3>
          <p class="text-[#C73B0F] font-bold text-base mt-1">$${postre.price.toFixed(2)}</p>
        </div>
      </article>
    `;
  }

  contenedorPostres.innerHTML = htmlCafeteria;
}

window.agregarAlCarrito = function(nombre) {
  let postreInfo = todosLosPostres.find((p) => p.name === nombre);
  carrito.push({ name: postreInfo.name, price: postreInfo.price, cantidad: 1 });
  actualizarPantallas();
};

window.incrementar = function(nombre) {
  let item = carrito.find((i) => i.name === nombre);
  if (item) item.cantidad++;
  actualizarPantallas();
};

window.decrementar = function(nombre) {
  let item = carrito.find((i) => i.name === nombre);
  if (item) {
    item.cantidad--;
    if (item.cantidad === 0) {
      carrito = carrito.filter((i) => i.name !== nombre);
    }
  }
  actualizarPantallas();
};

window.eliminarDelCarrito = function(nombre) {
  carrito = carrito.filter((i) => i.name !== nombre);
  actualizarPantallas();
};


function actualizarPantallas() {
  aplicarFiltros(); 
  dibujarPanelCarrito(); 
}


function dibujarPanelCarrito() {
  const contenedorCarrito = document.getElementById('contenido-carrito');
  const txtCantidadTotal = document.getElementById('cantidad-carrito');
  
  let cantidadTotalItems = 0;
  let precioTotal = 0;
  
  
  carrito.forEach(item => {
    cantidadTotalItems += item.cantidad;
    precioTotal += (item.price * item.cantidad);
  });

  txtCantidadTotal.innerText = cantidadTotalItems;

  
  if (carrito.length === 0) {
    contenedorCarrito.innerHTML = `
      <div class="flex flex-col items-center justify-center text-center py-6">
         <span class="text-4xl mb-4">🍰</span>
         <p class="text-stone-500 font-medium text-sm">Your added items will appear here</p>
      </div>
    `;
    return;
  }

  
  let htmlCarrito = '';
  carrito.forEach(item => {
    htmlCarrito += `
      <div class="flex justify-between items-center py-4 border-b border-stone-100 last:border-0">
        <div>
          <p class="font-semibold text-stone-800 text-sm">${item.name}</p>
          <div class="flex gap-3 text-sm mt-1">
            <span class="text-[#C73B0F] font-bold">${item.cantidad}x</span>
            <span class="text-stone-400">@ $${item.price.toFixed(2)}</span>
            <span class="text-stone-600 font-semibold">$${(item.price * item.cantidad).toFixed(2)}</span>
          </div>
        </div>
        <button onclick="window.eliminarDelCarrito('${item.name}')" class="w-5 h-5 rounded-full border border-stone-300 flex items-center justify-center text-stone-400 hover:text-stone-800 hover:border-stone-800 transition-colors">
          <span class="text-xs">×</span>
        </button>
      </div>
    `;
  });

  htmlCarrito += `
    <div class="flex justify-between items-center py-6 mt-2">
      <p class="text-stone-600 text-sm">Order Total</p>
      <p class="text-stone-800 font-bold text-2xl">$${precioTotal.toFixed(2)}</p>
    </div>
    <button class="w-full bg-[#C73B0F] text-white font-semibold py-3 rounded-full hover:bg-orange-900 transition-colors shadow-md">
      Confirm Order
    </button>
  `;

  contenedorCarrito.innerHTML = htmlCarrito;
}

function aplicarFiltros() {
  const textoBuscado = inputFiltroNombre.value.toLowerCase(); 
  const precioMinimo = parseFloat(inputPrecioMin.value) || 0; 
  const precioMaximo = parseFloat(inputPrecioMax.value) || Infinity;

  const postresFiltrados = todosLosPostres.filter((postre) => {
    const coincideNombre = postre.name.toLowerCase().includes(textoBuscado);
    const coincidePrecio = postre.price >= precioMinimo && postre.price <= precioMaximo;
    return coincideNombre && coincidePrecio;
  });

  dibujarTarjetas(postresFiltrados);
}

inputFiltroNombre.addEventListener('input', aplicarFiltros);
inputPrecioMin.addEventListener('input', aplicarFiltros);
inputPrecioMax.addEventListener('input', aplicarFiltros);

cargarMenu();