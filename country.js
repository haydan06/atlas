const params = new URLSearchParams(window.location.search);
const slug = params.get("c");

const country = countries.find(function (c) {
    return c.slug === slug;
});

if (!country) {
    document.querySelector("main").innerHTML = `
    <h2>Country not found</h2>
    <p>We couldn't find that country. <a href="countries.html">Back to all countries</a></p>`;
} else {
    document.title = `${country.name} - Atlas`;

    document.querySelectorAll(".country-name").forEach(function (el) {
        el.textContent = country.name;
    });

    const info = facts[country.code] || {};

    document.querySelectorAll("[data-fact]").forEach(function (el) {
        const value = info[el.dataset.fact];
        if (value) {
            el.textContent = value;
        }
    });

    const photo = document.querySelector("#country-photo");

    if (country.photo) {
        photo.src = country.photo;
        photo.alt = country.photoAlt;
    } else {
       photo.src = `https://flagicons.lipis.dev/flags/4x3/${country.code}.svg`;
       photo.alt = `Flag of ${country.name}`;
       photo.classList.add("is-flag");
    }
}