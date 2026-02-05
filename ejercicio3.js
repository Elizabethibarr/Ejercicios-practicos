class Nota {
    constructor(titulo, detalle) {
        this.titulo = titulo;
        this.detalle = detalle;
    }

    contarPalabras() {
        return this.detalle.split(" ").length;
    }

    mostrarNota() {
        console.log("Título:", this.titulo);
        console.log("Cantidad de palabras:", this.contarPalabras());
    }
}

const nota = new Nota(
    "Tarea",
    "Repasar programación orientada a objetos para el examen"
);

nota.mostrarNota();