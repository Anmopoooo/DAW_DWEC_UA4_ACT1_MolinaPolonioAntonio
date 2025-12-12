// Crea un símbolo para usarlo como clave oculta
const id = Symbol('id_empleado');

// Crea el objeto empleado y usa el símbolo como clave
let empleado = {
    nombre: "Carlos",
    puesto: "Desarrollador",
    [id]: 101 // Propiedad con clave Symbol
};

// Accede a la propiedad con el Symbol (se puede acceder directamente)
console.log("Acceso directo a la propiedad con Symbol:", empleado[id]);

// Intenta acceder a ella con un bucle for...in
console.log("\nPropiedades visibles con for...in:");

for (let clave in empleado) {
    // Los Symbol (id) son ignorados en la iteración for...in
    console.log(`Clave: ${clave}, Valor: ${empleado[clave]}`);
}