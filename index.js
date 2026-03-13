// Calculator by using java script

while (true) {
    console.log("==============================");
    console.log("      ADVANCED CALCULATOR     ");
    console.log("==============================");
    console.log("Select the Operatrion you want to perform 1-6");
    console.log("1.Addition");
    console.log("2.Subtraction");
    console.log("3.Multiplication");
    console.log("4.Division");
    console.log("5.Percentage");
    console.log("6.Exit");
let choice = prompt("enter you choice");
if (choice == 6) {
    console.log("Exiting the calculator");
    break;
}
let number1=Number(prompt("Enter the first number"));
let number2=Number(prompt("Enter the second number"));
if  (choice == 1) {
    console.log("The sum is " + (number1 + number2));
} else if (choice == 2) {
    console.log("The difference is " + (number1 - number2));
} else if (choice == 3) {
    console.log("The product is " + (number1 * number2));
} else if (choice == 4) {
    if (number2 == 0) {
        console.log("Error: Division by zero is not allowed");
    } else {
        console.log("The quotient is " + (number1 / number2));
    }
} else if (choice == 5) {
    console.log("The percentage is " + ((number1 / number2) * 100) + "%");
} else {
    console.log("Invalid choice. Please select a valid operation.");
}
}




