'use strict';

const numbers = [];
let number = Number(prompt('Enter a number:'));

while (!numbers.includes(number)) {
  numbers.push(number);
  number = Number(prompt('Enter a number:'));
}

alert(`${number} has already been given.`);

numbers.sort((a, b) => a - b);
console.log(numbers);
