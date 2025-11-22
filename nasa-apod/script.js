const resultsNav = document.getElementById("resultsNav");
const favoritesNav = document.getElementById("favoritesNav");
const imagesContainer = document.querySelector(".images-container");
const saveConfirmed = document.querySelector(".save-confirmed");
const loader = document.querySelector(".loader");

const count = 10;
const apiKey = "DEMO_KEY";
const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&count=${count}`;

let resultsArray = [];
let favorites = {};

function showContent(page) {
  window.scrollTo({ top: 0, behavior: "instant" });
  if (page === "results") {
    resultsNav.classList.remove("hidden");
    favoritesNav.classList.add("hidden");
  } else {
    favoritesNav.classList.remove("hidden");
    resultsNav.classList.add("hidden");
  }
  loader.classList.add("hidden");
}

function createDOMNode(page) {
  const currentArray =
    page === "results" ? resultsArray : Object.values(favorites);
  currentArray.forEach((result) => {
    const html = `<div class="card">
          <a href="${result.hdurl}" title="View Full Image" target="_blank">
            <img src="${
              result.url
            }" alt="NASA Picture of the day" class="card-img-top" loading="lazy" />
          </a>
          <div class="card-body">
            <h5 class="card-title">
              ${result.title}
            </h5>
            ${
              page === "results"
                ? `<p class="clickable" onclick="saveFavorite('${result.url}')">Add to Favorites</p>`
                : `<p class="clickable" onclick="removeFavorite('${result.url}')">Remove Favorites</p>`
            }
            <p class="card-text">
              ${result.explanation}
            </p>
            <small class="text-muted">
              <strong>${result.date}</strong>
              <span>${
                result.copyright === undefined ? "" : result.copyright
              }</span>
            </small>
          </div>
        </div>`;
    imagesContainer.insertAdjacentHTML("beforeend", html);
  });
}

function updateDOM(page) {
  if (localStorage.getItem("nasaFavorites")) {
    favorites = JSON.parse(localStorage.getItem("nasaFavorites"));
  }
  imagesContainer.textContent = "";
  createDOMNode(page);
  showContent(page);
}

async function getNasaPictures() {
  loader.classList.remove("hidden");
  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error("No res");
    resultsArray = await res.json();
    console.log(resultsArray);
    updateDOM("results");
  } catch (err) {
    console.error(err);
  }
}

function saveFavorite(itemUrl) {
  resultsArray.forEach((item) => {
    if (item.url.includes(itemUrl) && !favorites[itemUrl]) {
      favorites[itemUrl] = item;
      saveConfirmed.hidden = false;
      setTimeout(() => {
        saveConfirmed.hidden = true;
      }, 2000);

      localStorage.setItem("nasaFavorites", JSON.stringify(favorites));
    }
  });
}

function removeFavorite(itemUrl) {
  if (favorites[itemUrl]) {
    delete favorites[itemUrl];

    localStorage.setItem("nasaFavorites", JSON.stringify(favorites));

    updateDOM("favorites");
  }
}

getNasaPictures();
