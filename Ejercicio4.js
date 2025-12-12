// Crea un objeto carrito vacío
let carrito = {};

// Propiedad introducida por el usuario
let producto = "manzanas";

// Añade el producto dinámicamente usando una propiedad calculada
carrito[producto] = 10;

// O también puedes usar una variable para el nombre de la propiedad directamente
let otroProducto = "naranjas";
let cantidad = 5;

carrito[otroProducto] = cantidad;

// Imprime el objeto carrito
console.log("Carrito con propiedades calculadas:");
console.log(carrito);