'use strict'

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

    Its finished

    Hello Claude, I finished the project. Its missing the divide by 0 but i didnt think of something fun yet
    I decided to just do the JS part here, the HTML and CSS are pretty basic just for me to be able to test.
    I took my time, even tough its a simply calculator, I really played with JS and best, I didnt use u, its my code.
    I think that learning classes will make me grow lots. But not rushing, just felt the necessity here.
    I believe that it was really 'caveman' JS, I programmed like if it was C, i believe that JS is way more powerful
    than it. ANyway, in the code there is some questions, like functions expressions, declarations and arrow.
    Give me a note for the code. Im leaving these piece intact for adding stuff in README in future. I want to take
    some CSS classes before styling because I dont feel like i learnt any css since I styled the Guess My Number.
    
    My auto avaliation

    It is the kind of project that I open and say: It is a nice code. I could organizate, even its
    a simple project, the logic is not so complicated and better, at the middle of the machine dev,
    it start worked alone, i mean, when I was adding behaviors, the past behaviors were covering posible mistakes.
    I believe that it shows that the code is solid. I think that it is easy to add more functions in the future.
    Im actually happy!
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
    buffer = "";
    firstValue = 0;
    firstValueLength = 0;
    operator = 0;
    secondValue = 0;
    displayScreen.textContent = 0;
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
    '-': sub,
    '+': sum,
    '*': times,
    '/': divide
    };
    
const DEBUG = true;

// Declarations
const clearButton = document.querySelector('.clear__button');
const numberButton = document.querySelectorAll('.number__button');
const operatorButton = document.querySelectorAll('.operator__button');
const equalButton = document.querySelector('.equal__button');
const backspaceButton = document.querySelector('.backspace__button');
const displayScreen = document.querySelector('.display')

// Flag
const STATES = [
    'firstValue',
    'operator',
    'secondValue'
];


// Setup
let buffer;
let firstValue;
let firstValueLength;
let operator; 
let secondValue;
let secondValueLength;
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


// Number Button
numberButton.forEach(function (item) {
    /* Because Im using lots of elements under one tag, I must use mediaQueryAll
    This method returns me a list which I have to iterate */
    item.addEventListener('click', function () {
    if (state === STATES[0]) {
        // Number pressed on First Value Flag
        buffer += item.textContent;
        
        console.log(buffer)
        if (buffer[0] === '0' && buffer[1] === '.') {
            displayScreen.textContent = buffer;
            return
        }
        else if (buffer[0] === '0' && buffer[1]) {
            buffer = buffer.slice(1)
        } else if (buffer[1] === '0' && buffer[0] === '0') {
            buffer = buffer.slice(-1)}

        displayScreen.textContent = buffer;

        if (DEBUG) {
            console.log(`Number button on First value flag, concatenating to buffer: ${buffer}`)
        };

    } else if (state === STATES[1]) {
        // Number pressed on Operator flag
        if (!operator) {
            if (DEBUG) {
                console.log("Error - Operator missing")
            }
            return
        }

        operator = OPERATORS[buffer.slice(firstValueLength)];
        state = STATES[2];
        buffer += item.textContent;
        displayScreen.textContent = buffer;

        if (DEBUG) {
            console.log(`Number button pressed on Operator stage`);
            console.log(`Saving Operator and changing state`);
            console.log(`Operator: ${operator} / state: ${state}`);
        };

    } else if (state === STATES [2]) {
        // Number pressed on Second Value Flag
        buffer += item.textContent;
        displayScreen.textContent = buffer;

        if (DEBUG) {
            console.log("Number button pressed on Second Number flag");
            console.log(`Concatenating buffer: ${buffer}`);
        } 

    } else {
            if (DEBUG) {console.log("Weird user behavior detected")}
        };
    })
})

// Operator Button
operatorButton.forEach(function (item) {
    item.addEventListener('click', function() {
        if (state === STATES[0]) {
            // Operator Button on first flag
            if (!buffer) {
                if (DEBUG) {
                    console.log("Error -f None first value and Operator pressed")
                }
                return
            };
            
            firstValueLength = buffer.length;
            firstValue = Number(buffer);
            operator = OPERATORS[item.textContent]
            buffer += item.textContent;
            state = STATES[1];
            displayScreen.textContent = buffer;

            if (DEBUG) {
                console.log("Operator button pressed on First Value Flag");
                console.log("Buffer Value is not None");
                console.log("Converting to number, storing in variable and changing flag");
                console.log(`First Value: ${firstValue} / State: ${state} / Operator: ${operator}`);
            }
        } else if (state === STATES[1]) {
            // Operator button on Opeator flag
            buffer = buffer.slice(0, -1) + item.textContent;
            displayScreen.textContent = buffer;

            if (DEBUG) {console.log("Multiple operators on Operator Flag. Saving the last one")}

        } else if (state === STATES[2]) {
            // Operator button on Second Value flag
            secondValue = Number(buffer.slice(firstValueLength + 1));

            if (operator === divide && secondValue === 0) {
                return
            } // Have fun

            firstValue = resultFunction(firstValue, secondValue, operator);
            operator = OPERATORS[item.textContent];
            buffer = firstValue + item.textContent;
            displayScreen.textContent = buffer;

            if (DEBUG) {
                console.log("Operator pressed on Second Value Flag");
                console.log("Storing calculation and preparing next one");
                console.log(`Result: ${firstValue} / Operator: ${operator} / State: ${state}`);
            }

        } else {
            if (DEBUG) {console.log("Weird user behavior detected")}
        }
    })
})

// Equal Button
equalButton.addEventListener('click', function () {
    secondValue = Number(buffer.slice(firstValueLength + 1));
    
    if (operator === divide && secondValue === 0) {
        return
    } // Have fun
    
    if (!operator) {
        // 0 can be accepted on second value
        if (DEBUG) {
            console.log("Error - Equal pressed without full argument.")
        }
        return
    } 

    buffer = "";
    displayScreen.textContent = resultFunction(firstValue, secondValue, operator);
    state = STATES[0];
    
    if (DEBUG) {
        console.log("Equal button Pressed, all the values are present")
        console.log(`First value: ${firstValue} / Second Value: ${secondValue} / Operator: ${operator}`)
        console.log(`Cleaning buffer, calculating result: ${displayScreen.textContent} / state: ${state}`)
    }

})

// Backspace Button
backspaceButton.addEventListener('click', function () {
    if (state === STATES[0]) {
        if (buffer.length === 0) {
            if (DEBUG) {console.log("There is nothing to erase")}
            return
        }
        buffer = buffer.slice(0, Number(buffer.length) - 1);
        firstValue = Number(buffer)
        displayScreen.textContent = buffer;

        if (DEBUG) {
            console.log("Backspace pressed on first stage")
            console.log(`New first value: ${firstValue}`)
        }
    } else if (state == STATES[1]) {
        if (Number(buffer.length) === firstValueLength + 1) {
            state = STATES[0];

            if (DEBUG) {
                console.log("Backspace pressed on Operator flag without operator")
                console.log("Flag set to 0")
            }
            
        }

        buffer = buffer.slice(0, -1);
        displayScreen.textContent = buffer;

        if (DEBUG) {
            console.log(`Currently buffer: ${buffer}`)
        }

    } else {
        if (Number(buffer.length) === firstValueLength + 2 ) {
            state = STATES[1];

            if (DEBUG) {
                console.log("Buffer reached Operator level, changing state");
            }
        }

        buffer = buffer.slice(0, -1);
        displayScreen.textContent = buffer;

        if (DEBUG) {
            console.log(`Backspace pressed on Second Value`)
            console.log(`New Buffer: ${buffer}`)
        }
    }
})