// Objeto original
let usuario1 = {
    nombre: "Juan",
    edad: 30,
    email: "juan@ejemplo.com"
};

// Copia por referencia (usuario2 apunta a la misma dirección de memoria que usuario1)
let usuario2 = usuario1;

console.log("Usuario 1 antes de modificar usuario 2:", usuario1);

// Modifica una propiedad de usuario2
usuario2.edad = 35; // Esto también modifica usuario1

console.log("\n--- Modificación realizada en usuario2 ---");

// Observa cómo cambia usuario1
console.log("Usuario 1 después de modificar usuario 2:", usuario1);
console.log("Usuario 2:", usuario2);
// Ambos objetos son iguales porque son el mismo objeto en memoria