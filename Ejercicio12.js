let cuentaBancaria = {
    saldo: 1000,
    
    // Implementa el método toString
    toString: function() {
        // Retorna el saldo de forma legible
        return `Saldo: ${this.saldo} EUR`;
    }
};

// Al imprimir el objeto, JavaScript llama implícitamente a toString()
console.log("Imprimiendo el objeto cuentaBancaria (llama a toString):");
console.log(cuentaBancaria);

// También se puede llamar explícitamente
console.log("Llamada explícita a toString():", cuentaBancaria.toString());