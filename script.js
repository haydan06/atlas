console.log("Atlas JS is running")

const searchBox = document.querySelector(".citizenship-panel input");
const countryList = document.querySelector(".citizenship-panel ul");
const dropdown = document.querySelector(".citizenship");
const currentFlag = document.querySelector(".citizenship summary img");
const viewingLabel = document.querySelector("#viewing-nationality");
countries.sort(function (a, b) {
    return a.name.localeCompare(b.name);
})


function showCountries(list) {
    let html = "";

    if (list.length === 0) {
       countryList.innerHTML = "<li>No country found.</li>";
       return;
    }
    list.forEach(function (country) {
        html += `
        <li><button type="button" data-code="${country.code}">
            <img loading="lazy" src="https://flagicons.lipis.dev/flags/4x3/${country.code}.svg" alt ="">
            <span>${country.name}</span>
                </button></li> `;
    }); 

    countryList.innerHTML = html;
};

showCountries(countries);

function setNationality(country) {
    currentFlag.src = `https://flagicons.lipis.dev/flags/4x3/${country.code}.svg`;
    currentFlag.alt = `Your nationality: ${country.name}`;
    if (viewingLabel) {
        viewingLabel.textContent = `citizens of ${country.name}`
    }
}

searchBox.addEventListener("input", function () {
    const typed = searchBox.value.toLowerCase();

    const matches = countries.filter(function(country) {
        return country.name.toLowerCase().includes(typed);
    });

    showCountries(matches);
})

countryList.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    const code = button.dataset.code;
    const country = countries.find(function (c) {
        return c.code === code;
    });

    setNationality(country);
    localStorage.setItem("nationality", code);
    dropdown.removeAttribute("open");
})

const savedCode = localStorage.getItem("nationality");

const savedCountry = countries.find(function(c) {
    return c.code === savedCode;
});

if (savedCountry) {
    setNationality(savedCountry);
} else {
    currentFlag.src = "images/choose.svg";
    currentFlag.alt = "Choose your nationality";
};

document.addEventListener("click", function (event) {
    if (!dropdown.contains(event.target)) {
        dropdown.removeAttribute("open");
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        dropdown.removeAttribute("open");
    }
});

document.querySelectorAll(".country-list").forEach(function (list) {
    const continent = list.dataset.continent;

    list.innerHTML = countries
    .filter(function (c) {
        return c.continent === continent && !c.featured;
    })
    .map(function (c) {
        return `<li><a href="country.html?c=${c.slug}">${c.name}</a></li>`;
    })
    .join("");
});

document.querySelectorAll(".continent-grid[data-continent]").forEach(function (grid) {
    const continent = grid.dataset.continent;

    grid.innerHTML = countries
    .filter (function (c) {
        return c.continent === continent && c.featured;
    })
    .map(function (c) {
        return `
        <a class="continent-card" href="country.html?c=${c.slug}">
        <img src="${c.photo}" alt="${c.photoAlt}">
        <span>${c.name}</span>
        </a>`;
    })
    .join("");
})

const destinationBox = document.querySelector("#country-search");
const resultsList = document.querySelector("#search-results");

if (destinationBox) {
    destinationBox.addEventListener("input", function () {
        const typed = destinationBox.value.trim().toLowerCase();

        if (typed === "") {
            resultsList.innerHTML = "";
            return;
        }

        const matches = countries.filter(function (c) {
            return c.name.toLowerCase().includes(typed);
        });

        matches.sort(function (a, b) {
            const aStarts = a.name.toLowerCase().startsWith(typed);
            const bStarts = b.name.toLowerCase().startsWith(typed);

            if (aStarts && !bStarts) return -1;
            if (!aStarts && bStarts) return 1;
            return 0;
        })

        if (matches.length === 0) {
            resultsList.innerHTML = "<li>No country found yet.</li>";
            return;
        }

        resultsList.innerHTML = matches.map(function (c) {
            return `<li><a href="country.html?c=${c.slug}">
            <img src="https://flagicons.lipis.dev/flags/4x3/${c.code}.svg" alt ="">
            <span>${c.name}</span></a></li>`;
        }).join("");
    });
}