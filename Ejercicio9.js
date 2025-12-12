let persona = {
    nombre: "Ana",
    edad: 28,
    // Añade un método llamado saludar
    saludar: function() {
        // Utiliza this para referirse a las propiedades del propio objeto
        console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
    }
};

// Llama al método
persona.saludar();