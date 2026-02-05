class ConversionTemperatura {
    constructor(temperatura) {
        this.temperatura = temperatura;
    }

    fahrenheitACelsius() {
        return (this.temperatura - 32) * 5 / 9;
    }

    celsiusAFahrenheit() {
        return (this.temperatura * 9 / 5) + 32;
    }

    kelvinAFahrenheit() {
        return (this.temperatura - 273.15) * 9 / 5 + 32;
    }

    kelvinACelsius() {
        return this.temperatura - 273.15;
    }
}

const temp = new ConversionTemperatura(90);
console.log("Fahrenheit a Celsius:", temp.fahrenheitACelsius().toFixed(2));

const temp2 = new ConversionTemperatura(25);
console.log("Celsius a Fahrenheit:", temp2.celsiusAFahrenheit().toFixed(2));

const temp3 = new ConversionTemperatura(300);
console.log("Kelvin a Fahrenheit:", temp3.kelvinAFahrenheit().toFixed(2));
console.log("Kelvin a Celsius:", temp3.kelvinACelsius().toFixed(2));