    'use strict' 

    const debug = {
        key: false,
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

        round (value) {
            const threshold = 3;
            return Math.round((value * (10 ** threshold))) / (10 ** threshold)
        },

        calculate (x, y, op) {
            if (!this.check(x, y, op)) return;

            if (op === '/' && y === '0') {
                return 'Are u joking me?'
            }
            if (x === '3.111' && op === '/' && y === '1998') {
                // EasterEgg   
                document.querySelector('main').classList.toggle('hidden');
                document.querySelector('.easter__egg').classList.toggle('hidden');
                document.querySelector('body').classList.toggle('love');
            }

            return String(this.round(this.operations[op](Number(x), Number(y))));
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

        isFloat (value, val) {
            if (value.includes('.') && val === '.') return true;
            return false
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

        eqlPress () { if (this.data.op && this.data.value1 && this.data.value2)
            return this.result()
        },

        nmbPress (val) {
            if (val === '0' && (this.data.value1 === '0' || this.data.value2 === '0')) return;

            if (this.data.op) {
                if (!this.isFloat(this.data.value2, val)) this.data.value2 += val;
                debug.log('Second value:', `${this.data.value2}`);
                } else {
                    if (!this.isFloat(this.data.value1, val)) this.data.value1 += val;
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
                } else {  
                    this.data.value1 = this.result()
                    this.data.op = val; }
            }
        },

        bksPress () {
            const {value1, value2, op} = this.data;
            if (value2) {
                this.data.value2 = value2.slice(0,-1);
                debug.log('Second Value erased:', `${this.data.value2}`);
                return;
            } else if (op) {
                this.data.op = op.slice(0, -1)
                debug.log('Op erased:', `${op}`);
                return;
            } else if (!value1) {
                debug.log('Nothing to erase');
                return }
        
            this.data.value1 = value1.slice(0,-1);
            debug.log('First Value erased:', `${this.data.value1}`);
                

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