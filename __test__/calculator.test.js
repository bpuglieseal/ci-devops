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
