const API_URL = "https://countriesnow.space/api/v0.1/countries/capital";

const searchInput = document.getElementById("search");
const clearBtn = document.getElementById("clear-btn");
const statusEl = document.getElementById("status");
const listEl = document.getElementById("country-list");

let allCountries = [];

function renderCountries(countries) {
  listEl.innerHTML = "";

  if (countries.length === 0) {
    listEl.innerHTML = "<li>No matching countries found.</li>";
    return;
  }

  for (const country of countries) {
    const li = document.createElement("li");

    const nameEl = document.createElement("strong");
    nameEl.textContent = country.name;

    const capitalEl = document.createElement("span");
    const capital = country.capital ? country.capital.trim() : "";
    capitalEl.textContent = capital ? `Capital: ${capital}` : "Capital: Not listed";

    li.append(nameEl, capitalEl);
    listEl.append(li);
  }
}

function filterCountries() {
  const query = searchInput.value.trim().toLowerCase();
  clearBtn.hidden = query.length === 0;

  const filtered = allCountries.filter((country) => {
    const nameMatch = country.name.toLowerCase().includes(query);
    const capitalMatch = (country.capital || "").toLowerCase().includes(query);
    return nameMatch || capitalMatch;
  });

  statusEl.textContent = query
    ? `Showing ${filtered.length} of ${allCountries.length} countries`
    : `Showing ${allCountries.length} countries`;

  renderCountries(filtered);
}

async function loadCountries() {
  statusEl.textContent = "Loading countries...";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Server returned an error");
    }

    const result = await response.json();
    allCountries = result.data;

    statusEl.textContent = `Showing ${allCountries.length} countries`;
    renderCountries(allCountries);
  } catch (error) {
    statusEl.textContent = "Failed to load countries. Please check your internet connection.";
  }
}

searchInput.addEventListener("input", filterCountries);

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  filterCountries();
  searchInput.focus();
});

loadCountries();
