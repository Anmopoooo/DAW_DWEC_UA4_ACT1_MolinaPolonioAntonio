let persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera"
};

// Añade una nueva propiedad
persona.pais = "España"; // Añade pais con valor "España"

// Elimina la propiedad trabajo
delete persona.trabajo;

// Imprime el objeto completo
console.log("Objeto persona modificado:");
console.log(persona);