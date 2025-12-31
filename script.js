function openCalculator() {
    document.getElementById("calculator").style.display = "block";
}

function closeCalculator() {
    document.getElementById("calculator").style.display = "none";
}

function append(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        document.getElementById("display").value =
            eval(document.getElementById("display").value);
    } catch {
        alert("Invalid Input");
    }
}
