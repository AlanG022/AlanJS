<<<<<<< HEAD
// SERVICIOS
const servicios = [
{nombre:"Landing Page",precio:150000},
{nombre:"Sitio Web Corporativo",precio:300000},
{nombre:"E-commerce",precio:500000},
{nombre:"Mantenimiento mensual",precio:80000}
]

// CARRITO
let carrito = JSON.parse(localStorage.getItem("carrito")) || []

// DOM
const selectServicio = document.getElementById("servicio")
const cantidadInput = document.getElementById("cantidad")
const botonAgregar = document.getElementById("agregar")
const botonCalcular = document.getElementById("calcular")
const botonVaciar = document.getElementById("vaciar")

const listaServicios = document.getElementById("listaServicios")
const totalHTML = document.getElementById("total")


// AGREGAR SERVICIO
function agregarServicio(){

let precio = parseInt(selectServicio.value)

let nombre = selectServicio.options[selectServicio.selectedIndex].text

let cantidad = parseInt(cantidadInput.value)

let subtotal = precio * cantidad

let servicio = {
id:Date.now(),
nombre,
precio,
cantidad,
subtotal
}

carrito.push(servicio)

guardarStorage()

mostrarServicios()

}


// MOSTRAR SERVICIOS
function mostrarServicios(){

listaServicios.innerHTML=""

carrito.forEach(servicio=>{

let li=document.createElement("li")

li.innerHTML=`
<span>
${servicio.nombre} | Cantidad: ${servicio.cantidad} | $${servicio.subtotal}
</span>

<button class="eliminar" onclick="eliminarServicio(${servicio.id})">
Eliminar
</button>
`

listaServicios.appendChild(li)

})

}


// ELIMINAR SERVICIO
function eliminarServicio(id){

carrito = carrito.filter(servicio => servicio.id !== id)

guardarStorage()

mostrarServicios()

}


// CALCULAR TOTAL
function calcularTotal(){

let total = carrito.reduce((acc,servicio)=> acc + servicio.subtotal ,0)

totalHTML.innerText="Total: $" + total

}


// VACIAR CARRITO
function vaciarCarrito(){

carrito=[]

guardarStorage()

mostrarServicios()

totalHTML.innerText=""

}


// LOCAL STORAGE
function guardarStorage(){

localStorage.setItem("carrito",JSON.stringify(carrito))

}


// EVENTOS
botonAgregar.addEventListener("click",agregarServicio)

botonCalcular.addEventListener("click",calcularTotal)

botonVaciar.addEventListener("click",vaciarCarrito)


// CARGAR SI HAY DATOS
mostrarServicios()
=======

// El ARRAY
const servicios = [
    { nombre: "Landing Page", precio: 150000 },
    { nombre: "Sitio Web Corporativo", precio: 300000 },
    { nombre: "E-commerce", precio: 500000 },
    { nombre: "Mantenimiento mensual", precio: 80000 }
];

let totalPresupuesto = 0;


// Mostrara los servicios
function mostrarServicios() {
    let mensaje = "Servicios disponibles:\n\n";

    for (let i = 0; i < servicios.length; i++) {
        mensaje += (i + 1) + ". " +
                    servicios[i].nombre +
                    " - $" +
                    servicios[i].precio + "\n";
    }

    alert(mensaje);
    console.log(mensaje);
}


// funcion de seleccion de servicio
function seleccionarServicio() {

    let opcion = prompt(
        "Ingrese el número del servicio que desea contratar:\n" +
        "1 - Landing Page\n" +
        "2 - Sitio Web Corporativo\n" +
        "3 - E-commerce\n" +
        "4 - Mantenimiento mensual"
    );

    if (opcion === null) {
        return;
    }

    opcion = parseInt(opcion);

    if (isNaN(opcion) || opcion < 1 || opcion > servicios.length) {
        alert("Opción inválida.");
        return;
    }

    let cantidad = prompt("Ingrese la cantidad:");

    if (cantidad === null) {
        return;
    }

    cantidad = parseInt(cantidad);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad inválida.");
        return;
    }

    let servicioElegido = servicios[opcion - 1];
    let subtotal = servicioElegido.precio * cantidad;

    totalPresupuesto += subtotal;

    alert(
        "Servicio agregado:\n\n" +
        servicioElegido.nombre + "\n" +
        "Cantidad: " + cantidad + "\n" +
        "Subtotal: $" + subtotal
    );

    console.log("Agregado:", servicioElegido.nombre);
}


// .. mostrara el presupuesto
function mostrarTotal() {
    alert("Presupuesto total: $" + totalPresupuesto);
    console.log("Total final:", totalPresupuesto);
}

// .. esta es la Funcion 
function iniciarSimulador() {

    totalPresupuesto = 0;

    alert("Bienvenido al simulador de cotización");

    mostrarServicios();

    let continuar = true;

    while (continuar) {
        seleccionarServicio();
        continuar = confirm("¿Desea agregar otro servicio?");
    }

    mostrarTotal();
}

>>>>>>> e8dbf5b7b154a939ab08fe322073a7b260df6936
