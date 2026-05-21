function greetStudent(name) {
    alert("Hello, " + name + "!");
}

function addNumbers(num1, num2) {
    return num1 + num2;
}

function isAdult(age) {
    return age >= 18;
}

let userName = prompt("What is your name?");

greetStudent(userName);

let number1 = Number(prompt("Enter the first number:"));
let number2 = Number(prompt("Enter the second number:"));

let result = addNumbers(number1, number2);

alert("Result: " + result);

let age = Number(prompt("Enter your age:"));

alert(isAdult(age));