const moodButtons = document.querySelectorAll(".mood-section button");
const musicResults = document.querySelector(".music-results");
const resultsTitle = document.querySelector("#results-title");
const resultsText = document.querySelector("#results-text");
const searchInput = document.querySelector("#search-input");
const searchButton = document.querySelector("#search-button");
const musicData = {
  Happy: [
  { title: "Little Lies", artist: "Fleetwood Mac", image: "images/happy-little-lies.jpeg" },
  { title: "Time to Pretend", artist: "MGMT", image: "images/happy-time-to-pretend.jpeg" },
  { title: "It Was A Good Day", artist: "Ice Cube", image: "images/happy-it-was-a-good-day.jpeg" }
],
  Sad: [
  { title: "Nutshell", artist: "Alice In Chains", image: "images/sad-nutshell.jpeg" },
  { title: "Fake Plastic Trees", artist: "Radiohead", image: "images/sad-fake-plastic-trees.jpeg" },
  { title: "Black", artist: "Pearl Jam", image: "images/sad-black.jpeg" }
],
  Chill: [
  { title: "1985", artist: "Freddie Gibbs and Alchemist", image: "images/chill-1985.jpeg" },
  { title: "Paradise", artist: "Sade", image: "images/chill-paradise.jpeg" },
  { title: "Pink + White", artist: "Frank Ocean", image: "images/chill-pink-white.jpeg" }
],
  Focus: [
  { title: "Intro", artist: "The xx", image: "images/focus-intro.jpeg" },
  { title: "Xtal", artist: "Aphex Twin", image: "images/focus-xtal.jpeg" },
  { title: "You", artist: "BICEP and Ejeca", image: "images/focus-you.jpeg" }
],
Party: [
  { title: "You Dont Know Me", artist: "Armand Van Helden", image: "images/party-you-dont-know-me.jpeg" },
  { title: "Show Me Love", artist: "Robin S", image: "images/party-show-me-love.jpeg" },
  { title: "Mo Money Mo Problems", artist: "The Notorious B.I.G", image: "images/party-mo-money-mo-problems.jpeg" }
]
};

moodButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    moodButtons.forEach(function(item) {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const mood = button.textContent.trim();
    const songs = musicData[mood];

    resultsTitle.textContent = mood + " Picks";
    resultsText.textContent = "Here are some songs for a " + mood.toLowerCase() + " mood.";

    musicResults.innerHTML = "";

   songs.forEach(function(song) {
  musicResults.innerHTML += `
    <div class="music-card">
      <img src="${song.image}" alt="${song.title} cover">
      <h3>${song.title}</h3>
      <p>${song.artist}</p>
    </div>
  `;
});
  });
});
function showItunesResults(data) {
  resultsTitle.textContent = "Search Results";
  resultsText.textContent = "Here are some songs from your search.";

  musicResults.innerHTML = "";

  data.results.forEach(function(song) {
    musicResults.innerHTML += `
      <div class="music-card">
        <h3>${song.trackName}</h3>
        <p>${song.artistName}</p>
      </div>
    `;
  });
}

searchButton.addEventListener("click", function() {
  const searchTerm = searchInput.value.trim();

  if (searchTerm === "") {
    return;
  }

  const oldScript = document.querySelector("#itunes-script");

  if (oldScript) {
    oldScript.remove();
  }

  const script = document.createElement("script");
  script.id = "itunes-script";
  script.src = "https://itunes.apple.com/search?term=" + encodeURIComponent(searchTerm) + "&media=music&entity=song&limit=6&callback=showItunesResults";
  document.body.appendChild(script);
});