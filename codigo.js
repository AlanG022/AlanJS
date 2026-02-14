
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

