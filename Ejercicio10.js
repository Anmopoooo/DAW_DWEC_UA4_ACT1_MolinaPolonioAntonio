// Crea un constructor llamado Coche (función constructora)
function Coche(marca, modelo, anio) {
    // Utiliza this para asignar las propiedades al nuevo objeto
    this.marca = marca;
    this.modelo = modelo;
    this.anio = anio;
}

// Crea un nuevo objeto usando el constructor
let miCoche = new Coche("Toyota", "Corolla", 2022);

// Imprime el objeto creado
console.log("Objeto creado con el constructor Coche:");
console.log(miCoche);