# CI/DevOps - Calculadora en JavaScript

## Descripción del Proyecto

Este proyecto es una aplicación de **CI/DevOps** que implementa una calculadora en JavaScript. Demuestra las mejores prácticas de desarrollo moderno incluyendo testing automático, gestión de dependencias y ejecución de pruebas con herramientas nativas de Node.js.

## Herramientas Utilizadas

- **Node.js**: Runtime de JavaScript para ejecutar el código en servidor
- **pnpm v10.18.1**: Gestor de paquetes rápido y eficiente (alternativa a npm)
- **Node Test Runner**: Framework de testing nativo de Node.js (sin dependencias externas)
- **Node Assert**: Módulo nativo para realizar aserciones en los tests

## Estructura del Proyecto

```
.
├── package.json              # Configuración del proyecto
├── README.md                 # Este archivo
├── src/
│   ├── index.js             # Punto de entrada principal
│   └── lib/
│       └── calculator.js    # Módulo de la calculadora
└── __test__/
    └── calculator.test.js   # Tests unitarios
```

## Características

La clase `Calculator` implementa operaciones matemáticas básicas:

### Código de la Calculadora

```javascript
export class Calculator {
    add(a, b) {
        return a + b;
    }

    subtract(a, b) {
        return a - b;
    }

    multiply(a, b) {
        return a * b;
    }

    divide(a, b) {
        if (b === 0) {
            throw new Error("Cannot divide by zero");
        }
        return a / b;
    }
}
```

### Punto de Entrada (index.js)

```javascript
const { Calculator } = require('./lib/calculator');

function main() {
    const calculator = new Calculator();
    console.log("Addition:", calculator.add(5, 3));
    console.log("Subtraction:", calculator.subtract(5, 3));
    console.log("Multiplication:", calculator.multiply(5, 3));
    console.log("Division:", calculator.divide(5, 3));
}

main();
```

## Testing

El proyecto incluye tests automáticos que validan todas las operaciones de la calculadora usando Node Test Runner nativo:

### Archivo de Tests (__test__/calculator.test.js)

```javascript
const { it, describe } = require("node:test");
const assert = require("node:assert");
const { Calculator } = require("../src/lib/calculator");

describe("Calculator", () => {
    const calculator = new Calculator();

    it("should add two numbers correctly", () => {
        assert.strictEqual(calculator.add(5, 3), 8);
    });

    it("should subtract two numbers correctly", () => {
        assert.strictEqual(calculator.subtract(5, 3), 2);
    });

    it("should multiply two numbers correctly", () => {
        assert.strictEqual(calculator.multiply(5, 3), 15);
    });

    it("should divide two numbers correctly", () => {
        assert.strictEqual(calculator.divide(5, 3), 5 / 3);
    });

    it("should throw an error when dividing by zero", () => {
        assert.throws(() => calculator.divide(5, 0), /Cannot divide by zero/);
    });
});
```

## Instalación

Para instalar las dependencias del proyecto:

```bash
pnpm install
```

## Ejecución

Para ejecutar la aplicación:

```bash
node src/index.js
```

## Tests

Para ejecutar los tests automáticos:

```bash
pnpm test
```

O directamente:

```bash
node --test
```

## Resultado Esperado

La ejecución de los tests debería mostrar que todas las pruebas pasan exitosamente, validando:
- ✓ Suma correcta
- ✓ Resta correcta
- ✓ Multiplicación correcta
- ✓ División correcta
- ✓ Manejo de error al dividir por cero
