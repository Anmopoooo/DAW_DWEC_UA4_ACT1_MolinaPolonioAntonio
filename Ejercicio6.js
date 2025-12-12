let persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera",
    pais: "España"
};

// Utiliza un bucle for...in para recorrer el objeto
console.log("Recorriendo las propiedades de persona:");

for (let clave in persona) {
    // clave es el nombre de la propiedad (key)
    // persona[clave] es el valor de la propiedad (value)
    console.log(`Clave: ${clave}, Valor: ${persona[clave]}`);
}