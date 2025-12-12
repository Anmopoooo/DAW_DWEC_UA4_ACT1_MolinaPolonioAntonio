// Clase Base
class Vehiculo {
    constructor(marca) {
        this.marca = marca;
    }

    arrancar() {
        console.log(`El vehículo de marca ${this.marca} está arrancando.`);
    }
}

// Clase Hija
class Coche extends Vehiculo {
    constructor(marca, modelo) {
        // Llama al constructor de la clase base (Vehiculo)
        super(marca); 
        this.modelo = modelo;
    }

    // Sobrescribe el método arrancar()
    arrancar() {
        console.log(`El coche ${this.marca} ${this.modelo} está arrancando.`);
    }

    // Método adicional detener()
    detener() {
        console.log(`El coche ${this.marca} ${this.modelo} se ha detenido.`);
    }
}

// 1. Crea un objeto Coche
let miCoche = new Coche("Toyota", "Corolla");

// 2. Llama a los métodos
miCoche.arrancar(); // Llama al método sobrescrito de Coche
miCoche.detener();