const numberOne = document.getElementById("numberOne");
const numberTwo = document.getElementById("numberTwo");
const result = document.getElementById("result");
const status = document.getElementById("status");
const clearButton = document.getElementById("clearBtn");
const operationButtons = document.querySelectorAll(".operation-btn");

function getNumbers() {
    const first = Number(numberOne.value);
    const second = Number(numberTwo.value);

    if (numberOne.value.trim() === "" || numberTwo.value.trim() === "") {
        showError("Please enter both numbers");
        return null;
    }

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
        showError("Please enter valid numbers");
        return null;
    }

    return { first, second };
}

function showError(message) {
    result.textContent = message;
    result.classList.add("error");
    status.classList.add("error");
    status.innerHTML = "<span></span>Check Input";
}

function showResult(value) {
    const formattedValue = Number.isInteger(value)
        ? value.toLocaleString()
        : Number(value.toFixed(6)).toLocaleString();

    result.textContent = formattedValue;
    result.classList.remove("error");
    status.classList.remove("error");
    status.innerHTML = "<span></span>Calculated";
}

function add(first, second) {
    return first + second;
}

function subtract(first, second) {
    return first - second;
}

function multiply(first, second) {
    return first * second;
}

function divide(first, second) {
    if (second === 0) {
        showError("Cannot divide by zero");
        return null;
    }
    return first / second;
}

function calculate(operation) {
    const numbers = getNumbers();

    if (!numbers) {
        return;
    }

    const { first, second } = numbers;
    let calculatedResult;

    if (operation === "add") {
        calculatedResult = add(first, second);
    } else if (operation === "subtract") {
        calculatedResult = subtract(first, second);
    } else if (operation === "multiply") {
        calculatedResult = multiply(first, second);
    } else if (operation === "divide") {
        calculatedResult = divide(first, second);
    }

    if (calculatedResult !== null && calculatedResult !== undefined) {
        showResult(calculatedResult);
    }
}

operationButtons.forEach((button) => {
    button.addEventListener("click", () => {
        calculate(button.dataset.operation);
    });
});

clearButton.addEventListener("click", () => {
    numberOne.value = "";
    numberTwo.value = "";
    result.textContent = "0";
    result.classList.remove("error");
    status.classList.remove("error");
    status.innerHTML = "<span></span>Ready";
    numberOne.focus();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "-") {
        calculate(event.key === "+" ? "add" : "subtract");
    } else if (event.key === "*") {
        calculate("multiply");
    } else if (event.key === "/") {
        calculate("divide");
    } else if (event.key === "Escape") {
        clearButton.click();
    }
});
