
const display = document.getElementById("display");
const history = document.getElementById("history");
const buttons = document.querySelectorAll("button");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldReset = false;

// Update calculator display
function updateDisplay() {
    display.value = currentInput;

    history.textContent =
        previousInput !== null && operator !== null
            ? previousInput + " " + operator
            : "";
}

// Perform calculation
function calculate() {
    const first = Number(previousInput);
    const second = Number(currentInput);

    let result;

    switch (operator) {
        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "*":
            result = first * second;
            break;

        case "/":
            result = second === 0 ? "Error" : first / second;
            break;

        default:
            return;
    }

    currentInput = String(result);
    previousInput = null;
    operator = null;
    shouldReset = true;
}

// Button click events
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.textContent;

        // Number buttons
        if (value >= "0" && value <= "9") {

            if (shouldReset || currentInput === "Error") {
                currentInput = value;
                shouldReset = false;
            } else {
                currentInput =
                    currentInput === "0"
                        ? value
                        : currentInput + value;
            }

        }

        // Decimal button
        else if (value === ".") {

            if (shouldReset || currentInput === "Error") {
                currentInput = "0.";
                shouldReset = false;
            } else if (!currentInput.includes(".")) {
                currentInput += ".";
            }

        }

        // Clear button
        else if (value === "C") {

            currentInput = "0";
            previousInput = null;
            operator = null;
            shouldReset = false;

        }

        // Delete button
        else if (value === "DEL") {

            if (currentInput === "Error" || shouldReset) {
                currentInput = "0";
                shouldReset = false;
            } else {
                currentInput =
                    currentInput.length > 1
                        ? currentInput.slice(0, -1)
                        : "0";
            }

        }

        // Percentage button
        else if (value === "%") {

            if (currentInput !== "Error") {
                currentInput = String(Number(currentInput) / 100);
                shouldReset = true;
            }

        }

        // Operator buttons
        else if (["+", "-", "*", "/"].includes(value)) {

            if (currentInput === "Error") return;

            if (operator !== null && !shouldReset) {
                calculate();
            }

            previousInput = currentInput;
            operator = value;
            shouldReset = true;

        }

        // Equal button
        else if (value === "=") {

            if (operator !== null && !shouldReset) {
                calculate();
            }

        }

        updateDisplay();

    });

});

// Initial display
updateDisplay();
