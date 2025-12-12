let usuario1 = {
    nombre: "Juan",
    edad: 30,
    email: "juan@ejemplo.com"
};

// Clonación superficial usando Object.assign({}, fuente)
// Esto crea un nuevo objeto (clon) con las propiedades copiadas
let usuarioClon = Object.assign({}, usuario1);

// Alternativa: Clonación superficial usando Spread Syntax
// let usuarioClon = { ...usuario1 };

console.log("Usuario 1 antes de modificar el clon:", usuario1);

// Cambia una propiedad del clon
usuarioClon.edad = 40; // Solo cambia la edad en el clon

console.log("\n--- Modificación realizada en el clon ---");

// Imprime ambos objetos para comprobar que el original NO fue modificado
console.log("Usuario Original (usuario1):", usuario1);
console.log("Usuario Clon (usuarioClon):", usuarioClon);