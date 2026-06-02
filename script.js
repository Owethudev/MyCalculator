
const display = document.getElementById('calculator-display');

// Number buttons array
const Buttons = [
    document.getElementById('zero'),
    document.getElementById('one'),
    document.getElementById('two'),
    document.getElementById('three'),
    document.getElementById('four'),
    document.getElementById('five'),
    document.getElementById('six'),
    document.getElementById('seven'),
    document.getElementById('eight'),
    document.getElementById('nine')
];


// Operator buttons array
const OperatorButtons = [
    document.getElementById('decimal'),
    document.getElementById('divide'),
    document.getElementById('multiply'),
    document.getElementById('subtract'),
    document.getElementById('add')
];

const clear = document.getElementById('clear');
const equals = document.getElementById('equals');

//My functions for when buttons are clicked

function appendToDisplayForZero() {
    display.textContent += Buttons[0].textContent;
}

const appendToDisplayForOne = () => {
    display.textContent += Buttons[1].textContent;
};

const appendToDisplayForTwo = () => {
    display.textContent += Buttons[2].textContent;
};

const appendToDisplayForThree = () => {
    display.textContent += Buttons[3].textContent;
};

const appendToDisplayForFour = () => {
    display.textContent += Buttons[4].textContent;
};

const appendToDisplayForFive = () => {
    display.textContent += Buttons[5].textContent;
};

const appendToDisplayForSix = () => {
    display.textContent += Buttons[6].textContent;
};

const appendToDisplayForSeven = () => {
    display.textContent += Buttons[7].textContent;
};

const appendToDisplayForEight = () => {
    display.textContent += Buttons[8].textContent;
};

const appendToDisplayForNine = () => {
    display.textContent += Buttons[9].textContent;
};

const appendToDisplayForDecimal = () => {
    display.textContent += OperatorButtons[0].textContent;
};

const appendToDisplayForDivide = () => {
    display.textContent += OperatorButtons[1].textContent;
};

const appendToDisplayForMultiply = () => {
    display.textContent += OperatorButtons[2].textContent;
};

const appendToDisplayForSubtract = () => {
    display.textContent += OperatorButtons[3].textContent;
};

const appendToDisplayForAdd = () => {
    display.textContent += OperatorButtons[4].textContent;
};

const clearDisplay = () => {
    display.textContent = '';
};  

const calculateResult = () => {

    if (display.textContent.includes("+")){

        let parts = display.textContent.split("+");
        let num1 = Number(parts[0]);
        let num2 = Number(parts[1]);
        let result = num1 + num2 ;
        display.textContent = result;
    } else if (display.textContent.includes("-")){

        let parts = display.textContent.split("-");
        let num1 = Number(parts[0]);
        let num2 = Number(parts[1]);
        let result = num1 - num2 ;
        display.textContent = result;
    } else if (display.textContent.includes("x")){
        let parts = display.textContent.split("x");
        let num1 = Number(parts[0]);
        let num2 = Number(parts[1]);
        let result = num1 * num2 ;
        display.textContent = result;
    }else if (display.textContent.includes("÷")){
        let parts = display.textContent.split("÷");
        let num1 = Number(parts[0]);
        let num2 = Number(parts[1]);
        if (num2 === 0 ) {
            display.textContent = "Error: Division by zero";
        } else {
            let result = num1 / num2;
            display.textContent = result;
        }
    } 
    
}

//My event listeners for the buttons
equals.addEventListener('click', calculateResult);
clear.addEventListener('click', clearDisplay);

Buttons[0].addEventListener('click', appendToDisplayForZero);
Buttons[1].addEventListener('click', appendToDisplayForOne);
Buttons[2].addEventListener('click', appendToDisplayForTwo);
Buttons[3].addEventListener('click', appendToDisplayForThree);
Buttons[4].addEventListener('click', appendToDisplayForFour);
Buttons[5].addEventListener('click', appendToDisplayForFive);
Buttons[6].addEventListener('click', appendToDisplayForSix);
Buttons[7].addEventListener('click', appendToDisplayForSeven);
Buttons[8].addEventListener('click', appendToDisplayForEight);
Buttons[9].addEventListener('click', appendToDisplayForNine);

OperatorButtons[0].addEventListener('click', appendToDisplayForDecimal);

OperatorButtons[1].addEventListener('click', () => {

    calculateResult();
    appendToDisplayForDivide();
    

});


OperatorButtons[2].addEventListener('click', () => {

    calculateResult();
    appendToDisplayForMultiply();
    

});

OperatorButtons[3].addEventListener('click',() => {

    calculateResult();
    appendToDisplayForSubtract();
    

});

OperatorButtons[4].addEventListener('click', () => {

    calculateResult();
    appendToDisplayForAdd();
    
});
