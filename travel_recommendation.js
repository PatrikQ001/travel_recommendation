let queryconsult = document.getElementById("search-field");
let dropdown = document.getElementById("dropdown");
let result = document.getElementById("resultContainer");
document.getElementById('search-button').addEventListener('click', function() {
    let query = queryconsult.value.toLowerCase();

    fetch("travel_recommendation_api.json")
    .then((res) => res.json())
    .then((data) => {

        let resultsFound = false;
        console.log(data);
        console.log(query);
        if (query === "countries") {
            data.countries.map((country) => {
                country.cities.map((city) => {
                    showResult(city.name, city.imageUrl, city.description);
                    resultsFound = true;
                });
            });
        } else if (query === "temples") {
            data.temples.map((temple) => {
                showResult(temple.name, temple.imageUrl, temple.description);
                resultsFound = true;
            });
        } else if (query === "beaches") {
            data.beaches.map((beach) => {
                showResult(beach.name, beach.imageUrl, beach.description);
                resultsFound = true;
            });
        }

        if (resultsFound) {
            dropdown.style.display = "block";
        } else {
            result.innerHTML = `<p>No results found for "${query}". Please try another search.</p>`;
            dropdown.style.display = "block";
      }
    })
    .catch((error) => {
        console.error("Error fetching JSON:", error);
        result.innerHTML = `<p>There was an error loading the data. Please try again later.</p>`;
        dropdown.style.display = "block";
    });
});

document.getElementById('reset-button').addEventListener('click', function() {
    queryconsult.value = "";
    dropdown.style.display = "none";
});

const showResult = (name, img, description) => {
    result.innerHTML += `
      <h2 class="title">${name}</h2>
      <img class="search-img" src=${img} alt="image">
      <p class="description">${description}</p>
    `;
};

document.getElementById('close-button').addEventListener('click', function() {
    dropdown.style.display = "none";
});