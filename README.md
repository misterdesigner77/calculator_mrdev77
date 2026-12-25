# CALCULATOR PROJECT v2 - mrDEV
Check it on https://misterdesigner77.github.io/calculator_mrdev77/

![Foto da calculadora](./calculator.png)

## The Calculator

The calculator is a Project from Odin's Project. I took my time doing it because it is my most complex JS project so far (it's my second one). I challenged myself of not asking help to the IA and I accomplished it.

## The v2

### Logic

The first version of the code, I felt the **necessity of using classes** to organize the code, but I had not enough knowledge to build the class structure. I built then a state machine. The consequence was a not-so-organized and long code (~350 lines) and deployed it, the calculator worked as expected anyway, the project was done. After that, I dived in JS study, understanding the objects, arrays and dictionaries system. I didnt master classes... yet, but I felt comfortable and could see the code in an **array perspective**, with **isolation of responsbility** and short functions. I then refactored all the code, now it has about 160 lines **(half of the original)**, its easy to read and to add/remove features.

### Frontend

The v1 had also an terrible UI experience, I can perfectly say that it was a debug version, not a good experience for a user at all. I had the design in the mind, but I hadnt enough CSS experience to build what I wanted. Then I also studied CSS grid system. As in JS, I still not master it, but I could apply the technique and I feel happy with the result.

## My decisions

- Object over state and flag machine
- Buffer is now an object that controls the values
- Calculator object just knows about calculations and how to verify the numbers needed to make the calculation happen
- CSS grid for the keypad

## How to run it
```bash 
git clone git@github.com:misterdesigner77/calculator_mrdev77.git
```
Open index.html on the browser

See you soon! MrDev