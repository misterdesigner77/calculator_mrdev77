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
        return this.operations[operator](x, y);
    }
}

const buffer = {
    data: {
        text: "",
        threshold: "",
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
        this.separate() ?
        calculator.calculate(this.data.value1, this.data.value2, this.data.op) :
        debug.log('Ignoring error...')
    },

    eqlPress () {this.result()},

    nmbPress (val) {this.data.text += val; debug.log('Number pressed:', `${val}`,
                                                    'Buffer: ', `${this.data.text}`
    );},

    opPress (val) {
        if (!this.data.op) {
            // OP is a flag, it is not font of true
                this.data.op = this.data.text += val;
                this.data.threshold = this.data.text.length;
                debug.log('Operador adicionado:', `${val}`, 'Buffer:', `${this.data.text}`)
        } else {
            if (this.data.text.length === this.data.threshold) {
                    this.data.text = this.data.text.slice(0, -1) + val;
                this.data.op = val;
                debug.log('Operador substituido: ', `${val}`, 'Buffer: ', `${this.data.text}`)
            } else this.result();
        }
    },

    bksPress () {
        this.data.text = this.data.text.slice(0, -1);
        debug.log('Bkspace. Buffer:', `${this.data.text}`)
        if (this.data.text.length === (this.data.threshold - 2)) this.data.op = ""
    },

    separate () {
        if (this.data.op) {
            for (let i = 0; i < this.data.text.length; i++){
                if (i < this.data.threshold - 1) this.data.value1 += this.data.text[i];
                else if (i > this.data.threshold - 1) this.data.value2 += this.data.text[i];
            }
            this.data.op = this.data.text[this.data.threshold - 1];
            debug.log('Separando variaveis. ', `valor1: ${this.data.value1}`,
                `valor2: ${this.data.value2}`, `Op: ${this.data.op}`)
            return true;
        } else 
            debug.log('Primeiro valor nao encerrado. ', `Buffer: ${this.data.text}`);
            return false;
    },
}

const displayScreen = document.querySelector('.display')


document.querySelector('.clear__button')
.addEventListener('click', function () {buffer.reset();});

document.querySelectorAll('.number__button')
.forEach(function (item) {
    item.addEventListener('click', function () {
        buffer.nmbPress(item.textContent)})
});

document.querySelectorAll('.operator__button')
.forEach(function (item) {
    item.addEventListener('click', function() {buffer.opPress(item.textContent)})
})

document.querySelector('.equal__button')
.addEventListener('click', function () {buffer.eqlPress()})

// Backspace Button
document.querySelector('.backspace__button')
.addEventListener('click', function () {buffer.bksPress()})