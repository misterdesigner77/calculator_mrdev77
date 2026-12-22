'use strict'

/* 
    Hey! Its already V2 :D
    Now I felt comfortable dealing with objects in JS so I tried to apply it here
    I tried to use JS stuff like arrows and terciary, but in terciary case, i was not sucessfull.
    Anyway the time for this refactor was great, its really organized too.
    The code isnt done, there is a lot of limitations gave by Odins to aplly, mostly in buffer
    I want u to compare last code with this one, even tough its not ready.
    I will finish it, but use it to really build the objects on my mind, i feel like i used
    this.data. too many times.
    Point where I can upgrade further, some technics and etc
*/
 

const debug = {
    key: true,
    log (...message) {
        if (this.key) console.log(...message)
    }
}

const calculator = {
    operations: {
    '+': (x,y) => {return x + y;},
    '-': (x,y) => {return x - y},
    '*': (x,y) => {return x * y},
    '/': (x,y) => {return x / y}
    },

    calculate (x, y, operator) {
        if (!this.check(x, y, operator)) return;

        return this.operations[operator](Number(x), Number(y));
    },

    check (...parameters) {
        for (const parameter of parameters) if (!parameter) return false;
        return true;
    }

}

const buffer = {
    data: {
        value1: "",
        value2: "",
        op: ""
    },

    reset () {
        for (const variable in this.data) {
            this.data[variable] = "";
        };
        debug.log('Data reset'); 
    },

    result () {
        const result = calculator.calculate(this.data.value1, this.data.value2,
                                                this.data.op);
        debug.log('Result:', `${result}`);
        this.reset();
        return result;
    },

    eqlPress () {return this.result()},

    nmbPress (val) {
        if (val === '0' && this.data.value1 === '0' || this.data.value2 === '0') return;

        if (this.data.op) {
            this.data.value2 += val;
            debug.log('Second value:', `${this.data.value2}`);
            } else {
                this.data.value1 += val;
                debug.log('First value:', `${this.data.value1}`)}
    },

    opPress (val) {
        if (!this.data.value1) return;
        if (!this.data.op) {
                this.data.op = val;
                debug.log('Operador adicionado:', `${val}`)
        } else {
            if (!this.data.value2) {
                    this.data.op = val;
                    debug.log('Operador substituido: ', `${val}`, `${this.data.value1}`)
            } else 
                this.data.value1 = this.result()
                this.data.op = val;
        }
    },

    bksPress () {
        this.data.text = this.data.text.slice(0, -1);
        debug.log('Bkspace. Buffer:', `${this.data.text}`)
        if (this.data.text.length === (this.data.threshold - 2)) this.data.op = ""
    },

    buffer () {
        const {value1, value2, op} = this.data;
        return `${value1}` + `${op}` +`${value2}`
    }
}

const display = document.querySelector('.display')


document.querySelector('.clear__button')
.addEventListener('click', function () {
    buffer.reset();
    display.textContent = buffer.buffer();
});

document.querySelectorAll('.number__button')
.forEach(function (item) {
    item.addEventListener('click', function () {
        buffer.nmbPress(item.textContent)
        display.textContent = buffer.buffer();
    })
});

document.querySelectorAll('.operator__button')
.forEach(function (item) {
    item.addEventListener('click', function() {
        buffer.opPress(item.textContent)
        display.textContent = buffer.buffer();
    })
})

document.querySelector('.equal__button')
.addEventListener('click', function () {
    display.textContent = buffer.eqlPress();
})

// Backspace Button
document.querySelector('.backspace__button')
.addEventListener('click', function () {
    buffer.bksPress()
    display.textContent = buffer.buffer();
})