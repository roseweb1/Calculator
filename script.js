//--- Calculator Project ---

let history = [];

function Calculate(a,operator,b) {

    //Guard: ensure inputs are numbers
    if(typeof a !=="number" || typeof b !==
        "number"
    ){
        return"Error: inputs must be numbers";
    }
    let result;

    switch(operator){
        case "+":
            result = a + b;
            break; 

        case "-":
            result =a - b;
            break;
            
        case "*":
            result = a * b;
            break;
            
        case "/":
            if (b === 0) {
                return "Error: cannot divide by zero";
            } 
            result = a / b;
            break;
        case "%":
            result = a % b;
            break;
            
        default:
            return "Error: unknow operator";   
            

    }

    history.push(`${a} ${operator} ${b} 
        =${result}`);

    return result;

}
function calculateExpression(expression) {

  if (expression.startsWith("-")) {
    expression = "0" + expression;
}

let numbers = expression.match(/\d+\.?\d*|\.\d+/g);
let operators = expression.match(/[+÷×%\-]/g);

    if (!numbers || !operators ||
        numbers.length !== operators.length + 1) {
        return "Error";
    }

    numbers = numbers.map(Number);

    for (let i = 0; i < operators.length; ) {

        let result;

        if (operators[i] === "×") {
            result = numbers[i] * numbers[i + 1];
        }
        else if (operators[i] === "÷") {

            if (numbers[i + 1] === 0) {
                return "Error: cannot divide by zero";
            }

            result = numbers[i] / numbers[i + 1];
        }
        else if (operators[i] === "%") {
            result = numbers[i] % numbers[i + 1];
        }
        else {
            i++;
            continue;
        }

        numbers.splice(i, 2, result);
        operators.splice(i, 1);
    }

    let answer = numbers[0];

    for (let i = 0; i < operators.length; i++) {

        if (operators[i] === "+") {
            answer += numbers[i + 1];
        }
        else if (operators[i] === "-") {
            answer -= numbers[i + 1];
        }
    }

    return answer;
}


function showHistory(){
    console.log("Calculation History");
    history.forEach(function(item){
     console.log(item);   
    });
}

const display=
document.getElementById("display")
const preview =
document.getElementById("preview");


function updatePreview() {

    let expression = display.value;

    if (
        expression === "" ||
        /[+÷×%\-]$/.test(expression)
    ) {
        preview.textContent = "";
        return;
    }

    let result = calculateExpression(expression);

    if (typeof result !== "number" ||
        !Number.isFinite(result)) {
        preview.textContent = "";
        return;
    }

    preview.textContent = result;
}

const buttons= 
document.querySelectorAll(".buttons button");

buttons.forEach(function(button){
button.addEventListener("click",function(){

button.blur();

let value = button.value;


if (value === "=") {

    let expression = display.value;

    let result = calculateExpression(expression);

    display.value = result;
    preview.textContent = "";

    console.log("Answer:", result);
    if (typeof result === "number") {
    history.push(`${expression} = ${result}`);

}
    return;
}
if (value==="c"){
    display.value = "";
    preview.textContent = "";
    console.log("Calculator cleared");
    return;
}
if (value === "⌫") {
    display.value = display.value.slice(0, -1);
    updatePreview();
    return;
}
if (value === ".") {
    let parts = display.value.split(/[+÷×%\-]/);

    if (parts[parts.length - 1].includes(".")) {
        return;
    }
}
if (/[+÷×%\-]/.test(value)) {

    if (display.value === "" && value !== "-") {
        return;
    }

    if (/[+÷×%\-]$/.test(display.value)) {
        return;
    }
}
display.value += value

updatePreview();
    });
});


console.log(Calculate(10,"+",5));
console.log(Calculate(10,"-",3));
console.log(Calculate(4,"*",6));
console.log(Calculate(9,"/",3));
console.log(Calculate(10,"/",0));
console.log(Calculate(17,"%",5));
console.log(Calculate(5,"^",2));
console.log(Calculate("10","+",5));

showHistory();
document.addEventListener("keydown", function(event) {

    if (!isNaN(event.key) && event.key !== " ") {
    display.value += event.key;
    updatePreview();
}
if (event.key === ".") {
    let parts = display.value.split(/[+÷×%\-]/);

    if (parts[parts.length - 1].includes(".")) {
        return;
    }

    display.value += ".";
    updatePreview();
}
if (["+", "-", "*", "/", "%"].includes(event.key)) {

    let operator = event.key;

    if (operator === "*") operator = "×";
    if (operator === "/") operator = "÷";

    if (/[+÷×%\-]$/.test(display.value)) {
        return;
    }

    display.value += operator;
    updatePreview();
}
if (event.key === "Enter") {

    let result = calculateExpression(display.value);

    display.value = result;
    preview.textContent = "";

}

if (event.key === "Backspace") {
    display.value = display.value.slice(0, -1);
    updatePreview();
}
if (event.key === "Escape") {
    display.value = "";
    preview.textContent = "";
}
if (event.key.toLowerCase() === "c") {
    display.value = "";
    preview.textContent = "";
}

});