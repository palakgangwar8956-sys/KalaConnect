
alert("Welcome to KalaConnect!");

// VARIABLES
let websiteName = "KalaConnect";

const totalArtisans = 3;

console.log(websiteName);
console.log(totalArtisans);

// ARRAY
let artisans = ["Ram Kumar", "Smita Devi", "Neha Singh"];

console.log(artisans);

// OBJECT
let artisan = {
    name: "Ram Kumar",
    skill: "Pottery",
    location: "Agra"
};

console.log(artisan.name);
console.log(artisan.skill);

// SEARCH ARTISAN
function searchArtisan() {

    let name = document.getElementById("artisan-search").value;
    let category = document.getElementById("category-filter").value;
    let location = document.getElementById("location-filter").value;

    name = name.toLowerCase();
    category = category.toLowerCase();
    location = location.toLowerCase();

    let section = document.getElementsByClassName("artisan-list")[0];
    let cards = section.getElementsByClassName("artisan-card");

    for (let i = 0; i < cards.length; i++) {

        let cardText = cards[i].innerText.toLowerCase();

        let nameMatch = cardText.includes(name);
        let categoryMatch = cardText.includes(category);
        let locationMatch = cardText.includes(location);

        if (nameMatch && categoryMatch && locationMatch) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }

    }

}

// SEARCH BUTTON
let searchForm = document.getElementsByClassName("search-form")[0];

searchForm.onsubmit = function(event) {
    event.preventDefault();
    searchArtisan();
};

// FAVOURITE BUTTON
function favourite(button) {

    if (button.innerText == "♡ Favourite") {
        button.innerText = "♥ Favourited";
    } else {
        button.innerText = "♡ Favourite";
    }

}

// CONTACT FORM
let contactForm = document.getElementsByClassName("contact-form")[0];

contactForm.onsubmit = function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    alert("Thank you " + name + " for contacting us!");

    contactForm.reset();

};

// SHOW ARTISAN COUNT
function showArtisanCount() {

    alert("Total Artisans: " + totalArtisans);

}
