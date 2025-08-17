// Select all inputs in the order you want
let inputs = document.querySelectorAll('#firstNum, #secondNum, #operator');
let calculateBtn = document.getElementById('calculate');
let result = document.getElementById('result');

// Function to perform calculation
function doCalculation() {
    let firstNum = Number(document.getElementById('firstNum').value);
    let secondNum = Number(document.getElementById('secondNum').value);
    let operator = document.getElementById('operator').value;

    if (operator === '+') {
        result.textContent = firstNum + secondNum;
    } 
    else if (operator === '-') {
        result.textContent = firstNum - secondNum;
    } 
    else if (operator === '*') {
        result.textContent = firstNum * secondNum;
    } 
    else if (operator === '/') {
        result.textContent = secondNum !== 0 ? firstNum / secondNum : 'Error: divide by 0';
    } 
    else {
        result.textContent = 'Enter valid operator';
    }
}

// Handle button click
calculateBtn.onclick = function(event) {
    event.preventDefault(); // stop form refresh
    doCalculation();
}

// Handle Enter key navigation
inputs.forEach((input, index) => {
    input.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            if (index < inputs.length - 1) {
                // Go to next input
                inputs[index + 1].focus();
            } else {
                // If last input, do calculation
                doCalculation();
            }
        }
    });
});

