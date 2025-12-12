class CuentaBancaria {
    // Propiedad privada
    #saldo; 

    constructor(nombreTitular, saldoInicial) {
        // Propiedad pública
        this.nombreTitular = nombreTitular; 
        
        // Inicializa la propiedad privada
        this.#saldo = saldoInicial; 
    }

    // Método público para retornar el saldo
    obtenerSaldo() {
        return `${this.nombreTitular}, su saldo actual es: ${this.#saldo} EUR`;
    }

    // Método público para depositar
    depositar(monto) {
        if (monto > 0) {
            this.#saldo += monto;
            console.log(`Depósito de ${monto} EUR realizado. Nuevo saldo: ${this.#saldo} EUR`);
        } else {
            console.log("El monto del depósito debe ser mayor a 0.");
        }
    }

    // Método público para retirar
    retirar(monto) {
        if (monto > 0 && monto <= this.#saldo) {
            this.#saldo -= monto;
            console.log(`Retiro de ${monto} EUR realizado. Nuevo saldo: ${this.#saldo} EUR`);
        } else if (monto > this.#saldo) {
            console.log("ERROR: No hay fondos suficientes.");
        } else {
            console.log("El monto del retiro debe ser mayor a 0.");
        }
    }
}

// 1. Crea un objeto CuentaBancaria
let cuentaJuan = new CuentaBancaria("Juan", 1000);

// 2. Llama a los métodos
console.log(cuentaJuan.obtenerSaldo());

cuentaJuan.depositar(500); // Depósito de 500 EUR
cuentaJuan.retirar(200);   // Retiro de 200 EUR

// 3. Verificación de encapsulación
console.log("\n--- Intento de acceso directo a #saldo (debería ser undefined/error): ---");
console.log("Acceso directo a #saldo:", cuentaJuan["#saldo"]); // Intento fallido