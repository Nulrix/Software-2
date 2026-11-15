'use strict';

const dogs = [];

for (let i = 0; i < 6; i++) {
  dogs.push(prompt(`Name of dog ${i + 1}:`));
}

dogs.sort((a, b) => b.localeCompare(a));

const list = document.querySelector('#dogs');

for (let i = 0; i < dogs.length; i++) {
  const item = document.createElement('li');
  item.textContent = dogs[i];
  list.appendChild(item);
}
