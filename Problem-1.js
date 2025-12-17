 // Calculator using Class

class Calculator {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }

  calculate(operation) {
    switch (operation) {
      case "add":
        return this.a + this.b;
      case "sub":
        return this.a - this.b;
      case "mul":
        return this.a * this.b;
      case "div":
        if (this.b !== 0) {
          return this.a / this.b;
        } else {
          return "Division by zero not allowed";
        }
      default:
        return "Invalid operation";
    }
  }
}

// Example:
// const a = 10.5;
// const b = 2.5;
// const operation = "add";  

// const calc = new Calculator(a, b);
// console.log("Result:", calc.calculate(operation));
