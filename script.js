'use strict'

/*
It must finish the first 2 numbers calculations to start the new one
It should round decimals TODO - look at math lib
Handle = before having 2 numbers
Have some fun when someone divides by 0
Take care with multiple clicks in operators
Clear button
When the result is displayed, a new number will wipe out the currently data
Add a backspace

*/

/* 
    OK I feel a class borning here. There are multiples things happening
    but they all should behave equally.
    class Calculator - let firstValue, secondValue and Operator.
        Functions 
    - firstValue: 
        clean all posible data
        start declaring first value, when a operator is typed, store the first number

    - operator:
            wait for the next number to be pressed and store the operator
            If other operator is pressed, it must conserve the last one

    - result:
            wait for =
            if another operator, make the calculation in memory and use at first number
            If = is pressed, the result is displayed and firstValue is called
    
        Errors
    - the = button must check the conditions the program is. If there isnt 2 numbers yet, it must do nothing
    - Think something funny to when divide by 0

        Decisions
    - Clear button that calls firstValue
    - The backspace wont be a problem, since the number will just be saved when the operator is pressed.
    - I dont want to put one event listener per button.
        instead i will use something like a common class and 
        identify each number with its value in id.
        When the button is pressed, the common class returns
        its id and forms the equation


        Hello IA
    I dont know JS good enough to make this class. For me the ideal would be a calculator that calls those functions
    on typing, so like, something like a trigger on keyboard pressing would do the job, other than the calculators display
    Looking in the math documentation I must be able to handle the float number, but i want to do it using git branch
    after deploy. If is not yet my time to learn Classes dont worry, it will be done in the future
    
    Coding
    - I decided to go for a state machine for not dependind on IA to learn the class
    - Im already feeling losing control in DataTypes, IM missing saying what kind of variable
        the function accepts and return

*/
 

// Calculations
function sum (x, y) {
    return x + y;
};

function sub (x, y) {
    return x - y;
};

function times (x, y) {
    return x * y;
};

function divide (x, y) {
    return x / y;
};

// Helpers - When is it better to use declaration or expression?
function setFirstState () {
    buffer = 0;
    firstValue = 0;
    operator = 0;
    secondValue = 0;
    state = STATES[0];
    
    if (DEBUG)  {
        console.log("First state set")
        console.log(`Buffer value = ${buffer}`)
        console.log(`State value = ${state}`)
        console.log(`First value = ${firstValue}`)
        console.log(`Second value = ${secondValue}`)
        console.log(`Operator = ${operator}`)
        console.log("------")
    }
}

const resultFunction = function (firstNumber, secondNumber, operator) {
    // Operator is a variable that holds the calculation function
    // TODO - ROUND
    return operator(firstNumber, secondNumber)
}

// Settings
const OPERATORS = {
    '-': sub(),
    '+': sum(),
    '*': times(),
    '/': divide()
    };
    
const DEBUG = true;

// Declarations
const clearButton = document.querySelector('.clear__button');
const numberButton = document.querySelectorAll('.number__button');
const operatorButton = document.querySelectorAll('.operator__button');
const equalButton = document.querySelector('.equal__button');
const display = document.querySelector('.display')

// Flag
const STATES = [
    'firstValue',
    'operator',
    'secondValue'
];


// Setup
let buffer;
let firstValue;
let operator; 
let secondValue;
let state;
let result;
setFirstState();

// Clear Button
clearButton.addEventListener('click', function () {
    if (DEBUG) {console.log("Clear Button Pressed - Clearing all data...")};
    result = 0;
    setFirstState();
}
);

// The machine
numberButton.forEach(function (item) {
    /* Because Im using lots of elements under one tag, I must use mediaQueryAll
    This method returns me a list which I have to iterate */
    item.addEventListener('click', function () {
        if (DEBUG) {
        console.log(`A number button was pressed - Value: ${item.textContent}`)
    }
    if (state === STATES[0]) {
        // Number pressed on First Value Flag
        buffer += item.textContent;  

        if (DEBUG) {
            console.log(`First value flag, concatenating to buffer: ${buffer}`)
        };

    } else if (state === STATES[1]) {
        // Number pressed on Operator flag
        if (!operator) {} // TODO - simply do nothing

        operator = OPERATORS[item.textContent];
        state = STATES[2];

        if (DEBUG) {
            console.log(`Number button pressed on Operator stage`);
            console.log(`Saving Operator and changing state`);
            console.log(`Operator: ${operator}`);
            console.log(`state: ${state}`);
        };

    } else if (state === STATES [2]) {
        // Number pressed on Second Value Flag
        buffer += item.textContent;

        if (DEBUG) {
            console.log("Number button pressed on Second Number flag");
            console.log(`Concatenating buffer: ${buffer}`);
        }

    }
    })
})

operatorButton.forEach(function (item) {
    item.addEventListener('click', function() {
        if ()
    })
})


/* IF THE FLAG IS FIRST VALUE / 
    IF THE BUTTON PRESSED IS OPERATOR / 
             IF BUFFER IS 0 - ERROR /
             FIRSTVALUE = stringConverter
             CHANGE THE STATE
    IF IS A NUMBER
        CONCATENATE THE STRING
    ELSE / NOT VALID

IF THE FLAG IS OPERATOR /
    BUFFER = OPERATOR
    IF THE BUTTON PRESSED IS NUMBER /
        IF THERE IS NO OPERATOR / ERROR
        OPERATOR = OPERATORS['x']
        CHANGE THE STATE

    IF THE BUTTON IS AN OPERATOR
        BUFFER = OPERATOR

    ELSE / NOT VALID

IF THE FLAG IS SECOND VALUE /

    IF THE BUTTON PRESSED IS EQUAL /
        IF THE OPERATOR IS DIVIDE AND THE SECOND NUMBER IS 0 /

        SECONDVALUE = NUMBER(BUFFER)
        DISPLAY RESULTFUNCTION()
        SETFIRSTSTATE()

    IF THE BUTTON PRESSED IS OPERATOR
        IF THE OPERATOR IS DIVIDE AND THE SECOND NUMBER IS 0 /

        FIRSTVALUE = RESULTFUNCION
        OPERATOR = OPERATORS['X']

    IF THE BUTTON PRESSED IS A NUMBER
        CONCATENATE THE STRING - BUFFER
*/