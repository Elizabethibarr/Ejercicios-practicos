class Persona {
    constructor(nombre, peso, altura) {
        this.nombre = nombre;
        this.peso = peso;
        this.altura = altura;
    }

    calcularIMC() {
        return this.peso / (this.altura * this.altura);
    }

    mostrarResultado() {
        console.log("Nombre:", this.nombre);
        console.log("IMC:", this.calcularIMC().toFixed(2));
    }
}

const persona1 = new Persona("Juan", 72, 1.70);
persona1.mostrarResultado();