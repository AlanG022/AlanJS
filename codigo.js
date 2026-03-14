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