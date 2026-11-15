'use strict';

const count = parseInt(prompt('How many participants?'));
const participants = [];

for (let i = 1; i <= count; i++) {
  participants.push(prompt(`Name of participant ${i}:`));
}

participants.sort((a, b) => a.localeCompare(b));

const list = document.querySelector('#participants');

for (const participant of participants) {
  const item = document.createElement('li');
  item.textContent = participant;
  list.appendChild(item);
}
