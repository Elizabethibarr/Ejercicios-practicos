class Estudiante {
    constructor(nombre) {
        this.nombre = nombre;
        this.total = 0;
    }

    sancionar(falta, monto) {
        this.total += monto;
        console.log("Estudiante:", this.nombre);
        console.log("Falta cometida:", falta);
        console.log("Total a pagar: $" + this.total);
    }
}

const estudiante = new Estudiante("Pedro López");

estudiante.sancionar("Llegada tardía", 1);
estudiante.sancionar("No andar vestimenta apropiada", 5);