// Clase Base
class Animal {
    constructor(nombre) {
        this.nombre = nombre; // Inicializa la propiedad nombre
    }

    hacerSonido() {
        console.log(`${this.nombre} está haciendo un sonido.`); // Mensaje genérico
    }
}

// Clase Hija
class Perro extends Animal {
    constructor(nombre, raza) {
        // Llama al constructor de la clase base (Animal)
        super(nombre);
        this.raza = raza;
    }

    // Sobrescribe el método hacerSonido()
    hacerSonido() {
        console.log(`${this.nombre} está ladrando.`); // Mensaje específico
    }

    // Método adicional info()
    info() {
        console.log(`Nombre: ${this.nombre}, Raza: ${this.raza}`);
    }
}

// 1. Crea un objeto Perro
let miPerro = new Perro("Rex", "Pastor Alemán");

// 2. Llama a los métodos
miPerro.hacerSonido(); // Llama al método sobrescrito
miPerro.info();