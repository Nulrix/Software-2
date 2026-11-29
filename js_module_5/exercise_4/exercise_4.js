'use strict';

const form = document.querySelector('#search-form');
const input = document.querySelector('#query');
const results = document.querySelector('#results');
const defaultImage = 'https://placehold.co/210x295?text=Not%20Found';

async function getShows(searchTerm) {
  const response = await fetch(`https://api.tvmaze.com/search/shows?q=${searchTerm}`);
  const shows = await response.json();
  return shows;
}

function showResults(shows) {
  results.innerHTML = '';

  for (const result of shows) {
    const article = document.createElement('article');

    const heading = document.createElement('h2');
    heading.textContent = result.show.name;
    article.appendChild(heading);

    const link = document.createElement('a');
    link.href = result.show.url;
    link.target = '_blank';
    link.textContent = result.show.url;
    article.appendChild(link);

    const image = document.createElement('img');
    image.src = result.show.image ? result.show.image.medium : defaultImage;
    image.alt = result.show.name;
    article.appendChild(image);

    const summary = document.createElement('div');
    summary.innerHTML = result.show.summary;
    article.appendChild(summary);

    results.appendChild(article);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const shows = await getShows(input.value);
    showResults(shows);
  } catch (error) {
    console.log(error.message);
  }
});
