

const display = document.getElementById("display");

const buttons = document.querySelectorAll(".btn");




let currentInput = "0";

let previousInput = null;

let operator = null;

let waitingForNextNumber = false;

let errorState = false;




function updateDisplay() {

    display.value = currentInput;

}




function inputNumber(number) {

   
    if (errorState) {

        currentInput = number;

        errorState = false;

        waitingForNextNumber = false;

        updateDisplay();

        return;
    }


    
    if (waitingForNextNumber) {

        currentInput = number;

        waitingForNextNumber = false;

    }

  
    else if (currentInput === "0") {

        currentInput = number;

    }

    
    else {

        currentInput += number;

    }


    updateDisplay();

}




function inputDecimal() {

    
    if (errorState) {

        currentInput = "0.";

        errorState = false;

        waitingForNextNumber = false;

        updateDisplay();

        return;
    }


    
    if (waitingForNextNumber) {

        currentInput = "0.";

        waitingForNextNumber = false;

        updateDisplay();

        return;
    }


    
    if (!currentInput.includes(".")) {

        currentInput += ".";

    }


    updateDisplay();

}




function clearCalculator() {

    currentInput = "0";

    previousInput = null;

    operator = null;

    waitingForNextNumber = false;

    errorState = false;


    updateDisplay();

}




function deleteLastCharacter() {

    // Do nothing if Error is displayed
    if (errorState) {

        clearCalculator();

        return;
    }


    // If waiting for next number
    if (waitingForNextNumber) {

        return;

    }


    // Remove last character
    if (currentInput.length > 1) {

        currentInput =
            currentInput.slice(0, -1);

    }

    // If only one character remains
    else {

        currentInput = "0";

    }


    updateDisplay();

}




function calculate(
    firstNumber,
    secondNumber,
    selectedOperator
) {

    const first = parseFloat(firstNumber);

    const second = parseFloat(secondNumber);


    // Make sure both values are valid
    if (
        Number.isNaN(first) ||
        Number.isNaN(second)
    ) {

        return "Error";

    }


    // Perform operation
    switch (selectedOperator) {


        // Addition
        case "+":

            return first + second;


        // Subtraction
        case "−":

            return first - second;


        // Multiplication
        case "×":

            return first * second;


        // Division
        case "÷":

            // OASIS REQUIREMENT:
            // Prevent division by zero

            if (second === 0) {

                return "Error";

            }

            return first / second;


        // Modulus
        case "%":

            if (second === 0) {

                return "Error";

            }

            return first % second;


        default:

            return second;
    }

}




function handleOperator(nextOperator) {

    // Don't continue calculation after Error
    if (errorState) {

        return;

    }


    const inputValue =
        parseFloat(currentInput);


    // If user presses operators repeatedly
    if (
        operator &&
        waitingForNextNumber
    ) {

        operator = nextOperator;

        return;

    }


    // Store first number
    if (previousInput === null) {

        previousInput = inputValue;

    }

    // Operator chaining
    else if (operator) {

        const result = calculate(
            previousInput,
            inputValue,
            operator
        );


        // Handle calculation error
        if (result === "Error") {

            showError();

            return;

        }


        currentInput = String(result);

        previousInput = result;

        updateDisplay();

    }


    // Store new operator
    operator = nextOperator;

    waitingForNextNumber = true;

}



function handleEquals() {

    // Nothing to calculate
    if (
        operator === null ||
        previousInput === null
    ) {

        return;

    }


    const secondNumber =
        parseFloat(currentInput);


    const result = calculate(
        previousInput,
        secondNumber,
        operator
    );


    // Handle Error
    if (result === "Error") {

        showError();

        return;

    }


    // Show result
    currentInput = String(result);


   
    previousInput = null;

    operator = null;

    waitingForNextNumber = true;


    updateDisplay();

}




function showError() {

    currentInput = "Error";

    previousInput = null;

    operator = null;

    waitingForNextNumber = true;

    errorState = true;


    updateDisplay();

}



buttons.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            
            if (
                button.classList.contains("number")
            ) {

                const number =
                    button.dataset.number;


                if (number === ".") {

                    inputDecimal();

                }

                else {

                    inputNumber(number);

                }

            }


           
            else if (
                button.classList.contains("operator")
            ) {

                const selectedOperator =
                    button.dataset.operator;


                handleOperator(
                    selectedOperator
                );

            }


            else if (
                button.dataset.action === "clear"
            ) {

                clearCalculator();

            }


            
            else if (
                button.dataset.action === "delete"
            ) {

                deleteLastCharacter();

            }


            
            else if (
                button.dataset.action === "equals"
            ) {

                handleEquals();

            }

        }
    );

});




document.addEventListener(
    "keydown",
    function (event) {

        const key = event.key;


       
        if (key >= "0" && key <= "9") {

            inputNumber(key);

        }


        else if (key === ".") {

            inputDecimal();

        }


        
        else if (key === "+") {

            handleOperator("+");

        }


        
        else if (key === "-") {

            handleOperator("−");

        }


        
        else if (key === "*") {

            handleOperator("×");

        }


        
        else if (key === "/") {

            handleOperator("÷");

        }


        
        else if (key === "%") {

            handleOperator("%");

        }


        
        else if (
            key === "Enter" ||
            key === "="
        ) {

            handleEquals();

        }


        
        else if (key === "Backspace") {

            deleteLastCharacter();

        }


        
        else if (key === "Escape") {

            clearCalculator();

        }

    }
);




updateDisplay();