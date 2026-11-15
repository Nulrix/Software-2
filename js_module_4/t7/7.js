'use strict';

const trigger = document.querySelector('#trigger');
const image = document.querySelector('#target');

function showPicB() {
  image.src = 'img/picB.jpg';
}

function showPicA() {
  image.src = 'img/picA.jpg';
}

trigger.addEventListener('mouseenter', showPicB);
trigger.addEventListener('mouseleave', showPicA);
