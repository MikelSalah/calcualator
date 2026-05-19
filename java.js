let display = document.getElementById("display");

function appendValue(value){

    display.value += value;

}

function calculate(){

    display.value = eval(display.value);

}

function clearDisplay(){

    display.value = "";

} 


window.onload = function () {
    let savedData = localStorage.getItem("calculatorData");

    if (savedData) {
        display.value = savedData;
    }
};

function appendValue(value) {
    display.value += value;

    localStorage.setItem("calculatorData", display.value);
}

function calculate() {
    display.value = eval(display.value);

    localStorage.setItem("calculatorData", display.value);
}

function clearDisplay() {
    display.value = "";

    localStorage.removeItem("calculatorData");
}