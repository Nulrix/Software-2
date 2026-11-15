'use strict';

const numbers = [];

for (let i = 1; i <= 5; i++) {
  numbers.push(Number(prompt(`Enter number ${i}:`)));
}

for (let i = numbers.length - 1; i >= 0; i--) {
  console.log(numbers[i]);
}
