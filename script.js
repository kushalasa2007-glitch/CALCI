let display = document.getElementById("display");

function appendValue(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = "";
    document.getElementById("result").innerText = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// Trigonometry
function applyTrig(func) {
    let value = parseFloat(display.value);
    if (isNaN(value)) {
        display.value = "Invalid";
        return;
    }

    let radians = value * (Math.PI / 180);

    let result;
    if (func === "sin") result = Math.sin(radians);
    if (func === "cos") result = Math.cos(radians);
    if (func === "tan") result = Math.tan(radians);

    display.value = result.toFixed(5);
}

// Matrix Multiplication (2x2 only)
function multiplyMatrix() {
    try {
        let A = parseMatrix(document.getElementById("matrixA").value);
        let B = parseMatrix(document.getElementById("matrixB").value);

        let result = [
            [
                A[0][0]*B[0][0] + A[0][1]*B[1][0],
                A[0][0]*B[0][1] + A[0][1]*B[1][1]
            ],
            [
                A[1][0]*B[0][0] + A[1][1]*B[1][0],
                A[1][0]*B[0][1] + A[1][1]*B[1][1]
            ]
        ];

        document.getElementById("result").innerText =
            `Result: [[${result[0]}],[${result[1]}]]`;

    } catch {
        document.getElementById("result").innerText = "Invalid Matrix Input";
    }
}

function parseMatrix(str) {
    return str.split(";").map(row => row.split(",").map(Number));
}