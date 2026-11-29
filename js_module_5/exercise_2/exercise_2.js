'use strict';

const form = document.querySelector('#search-form');
const input = document.querySelector('#query');

async function getShows(searchTerm) {
  const response = await fetch(`https://api.tvmaze.com/search/shows?q=${searchTerm}`);
  const shows = await response.json();
  return shows;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const shows = await getShows(input.value);
    console.log(shows);
  } catch (error) {
    console.log(error.message);
  }
});
