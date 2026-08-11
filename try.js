// Display select
const display = document.getElementById("display");

// Number / Operator 
function appendValue(value) {
    display.value += value;
}

// C Button
function clearDisplay() {
    display.value = "";
}

// +/- Button
function plusMinus() {
    if (display.value === "") {
        return;
    }

    if (display.value.startsWith("-")) {
        display.value = display.value.substring(1);
    } else {
        display.value = "-" + display.value;
    }
}

// % Button
function percentage() {
    if (display.value === "") {
        return;
    }

    display.value = Number(display.value) / 100;
}

// = Button
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
