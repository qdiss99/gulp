const apiKey = "730e5f7d";
const searchInput = document.getElementById("search");
const resultsContainer = document.getElementById("results");


async function fetchMovies(query) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (data.Response === "False") {
            resultsContainer.innerHTML = `<p>❌ ${data.Error}</p>`;
            return;
        }

        displayResults(data.Search);
    } catch (error) {
        resultsContainer.innerHTML = `<p>⚠️ Помилка: ${error.message}</p>`;
    }
}


function displayResults(movies) {
    resultsContainer.innerHTML = movies.map(movie => `
    <div class="movie">
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
      <p><em>${movie.Type}</em></p>
    </div>
  `).join("");
}


searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();
    if (query.length > 2) {
        fetchMovies(query);
    } else {
        resultsContainer.innerHTML = "";
    }
});