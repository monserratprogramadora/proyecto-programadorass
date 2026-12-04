// This JavaScript code identifies the user's semester and displays the corresponding book catalog.
// It also checks if the user is logged in, displays a welcome message, and allows users to search for books, add or remove them from the shopping cart, calculate the purchase total, and log out.

let semestre = document.body.dataset.semestre;

let catalogos = {
    1: [
        ["Selected Mathematics Topics 1","Mathematics","",260,"temas de mate1.jpeg"],
        ["Boarding Pass 1","English","",260,"boarding pass1.jpeg"],
        ["Historical Awareness 1","History","",260,"concienciahistoria1.jpeg"],
        ["Identification of Matter and Energy in the Environment","Science","",260,"identificacion de materia.jpeg"],
        ["Application of Digital Technologies","Applications","",260,"historialibro.webp"]
    ],
    2: [
        ["Selected Mathematics Topics 2","Mathematics","",260,"temas de mate 2sem.png"],
        ["Boarding Pass 2","English","",260,"boarding pass2.gif"],
        ["Historical Awareness 2","History","",260,"concienciashistorica2.jpeg"],
        ["Digital Culture 2","Digital Culture","",260,"culturadigital2.jfif"],
        ["Language and Communication","Spanish","",260,"lengua2.jfif"]
    ],
    3: [
        ["Mathematical Thinking 3","Mathematics","",260,"pensamiento-matematico-3.webp"],
        ["Boarding Pass 3","English","",260,"boarding-pass-3.webp"],
        ["Historical Awareness 3","History","",260,"concienciahistorica3.jfif"],
        ["Language and Communication 3","Spanish","",260,"lengua3.jfif"],
        ["Humanities 3","Humanities","",260,"humanidades3.jfif"],
        ["Social Sciences 3","Science","",260,"sociales3.jfif"]
    ],
    4: [
        ["Selected Mathematics Topics 2","Mathematics","",260,""],
        ["Boarding Pass 4","English","",260,"boarding pass4.gif"],
        ["Historical Awareness","History","",260,""],
        ["Business Administration Applications","Administration","",260,""],
        ["Energy in Everyday Life Processes","Science","",260,""]
    ],
    5: [
        ["Selected Mathematics Topics","Mathematics","",260,"matelibro.gif"],
        ["Boarding Pass 5","English","",260,"libroingles.webp"],
        ["Historical Awareness","History","",260,"historialibro.webp"],
        ["Business Administration Applications","Administration","",260,"administracionlibro.png"],
        ["Energy in Everyday Life Processes","Science","",260,"laenergialibro.gif"]
    ],
    6: [
        ["Selected Mathematics Topics 2","Mathematics","",260,""],
        ["Boarding Pass 6","English","",260,"ingles-boarding-pass-6.webp"],
        ["Historical Awareness","History","",260,""],
        ["Business Administration Applications","Administration","",260,""],
        ["Energy in Everyday Life Processes","Science","",260,""]
    ]
};

let libros = catalogos[semestre] || [];
let carrito = [];

// CHECK USER
let controlActivo = sessionStorage.getItem("usuarioActivo");
let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

let usuario = usuarios.find(u => u.control === controlActivo);

if(!usuario){
    window.location.href = "login.html";
}

else if(usuario.semestre != semestre){
    window.location.href = "semestre" + usuario.semestre + ".html";
}

else {
    document.getElementById("bienvenida").innerText =
    "Hello, " + usuario.nombre + "!";
}

// DISPLAY BOOKS
function mostrarLibros(){
    let catalogo = document.getElementById("catalogo");
    catalogo.innerHTML = "";

    libros.forEach((libro,i)=>{
        catalogo.innerHTML += `
        <div class="col-md-4 col-lg-3 libro-item">
        <div class="card libro">
        <img src="${libro[4]}" class="imagen-libro">
        <div class="card-body">
        <span class="badge bg-primary">${libro[1]}</span>
        <h5 class="mt-2">${libro[0]}</h5>
        <p class="text-secondary">${libro[2]}</p>
        <p class="precio">$${libro[3].toFixed(2)}</p>
        <button class="btn btn-principal w-100" onclick="agregarCarrito(${i})">
        Add to Cart
        </button>
        </div>
        </div>
        </div>`;
    });
}

// ADD TO CART
function agregarCarrito(i){
    let libro = libros[i];

    let encontrado = carrito.find(item=>item.nombre===libro[0]);

    if(encontrado){
        alert("This book is already in your shopping cart.");
        return;
    }

    carrito.push({
        nombre:libro[0],
        precio:libro[3],
        cantidad:1
    });

    mostrarCarrito();
    alert("Book added to cart.");
}

// DISPLAY SHOPPING CART
function mostrarCarrito(){
    let contenido = document.getElementById("productosCarrito");
    let total = 0, cantidad = 0;
    contenido.innerHTML = "";

    if(carrito.length===0)
        contenido.innerHTML = '<p class="text-secondary text-center">Your cart is empty.</p>';

    carrito.forEach((libro,i)=>{
        let subtotal = libro.precio*libro.cantidad;
        total += subtotal;
        cantidad += libro.cantidad;

        contenido.innerHTML += `
        <div class="border rounded p-3 mb-3">
        <h6>${libro.nombre}</h6>
        <p>Price: $${libro.precio.toFixed(2)}</p>
        <p>Quantity: ${libro.cantidad}</p>
        <p class="fw-bold">Subtotal: $${subtotal.toFixed(2)}</p>
        <button class="btn btn-danger btn-sm" onclick="eliminarLibro(${i})">Remove</button>
        </div>`;
    });

    document.getElementById("total").innerText = total.toFixed(2);
    document.getElementById("cantidadCarrito").innerText = cantidad;
}

// REMOVE BOOK
function eliminarLibro(i){
    carrito.splice(i,1);
    mostrarCarrito();
}

// SEARCH BOOKS
function buscarLibros(){
    let texto = document.getElementById("buscarLibro").value.toLowerCase();
    let elementos = document.getElementsByClassName("libro-item");
    let encontrados = 0;

    for(let libro of elementos){
        let mostrar = libro.innerText.toLowerCase().includes(texto);
        libro.style.display = mostrar ? "" : "none";
        if(mostrar) encontrados++;
    }

    document.getElementById("sinResultados").style.display =
    encontrados ? "none" : "block";
}

// COMPLETE PURCHASE
function finalizarCompra(){
    if(carrito.length===0) alert("Your cart is empty.");
    else{
        alert("Purchase completed successfully! Thank you for shopping with us.");
        carrito = [];
        mostrarCarrito();
    }
}

// LOG OUT
function cerrarSesion(){
    if(confirm("Do you want to log out?")){
        sessionStorage.removeItem("usuarioActivo");
        window.location.href = "login.html";
    }
}

// INITIALIZE
mostrarLibros();
mostrarCarrito();
