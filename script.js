
const searchBox = document.getElementById("site-search");
const feedback = document.getElementById("search-feedback");
const cards = document.querySelectorAll(".card-container > div");
//
searchBox.addEventListener("input", function () {


    const searchText = searchBox.value.trim().toLowerCase();

    // Count how many cards match the search.
    let matches = 0;

    // Check each card one at a time.
    cards.forEach(function (card) {
        // Get the card's title, like "Dining", in lowercase.
        const title = card.querySelector("h2").textContent.toLowerCase();

        // If the title contains the search text, show the card. Otherwise hide it.
        if (title.includes(searchText)) {
            card.style.display = "";      
            matches++;
        } else {
            card.style.display = "none";  
        }
    });

    // Show the user feedback based on what happened.
    if (searchText === "") {
        feedback.textContent = "Type to filter the resources below.";
    } else if (matches === 0) {
        feedback.textContent = "No resources found for \"" + searchText + "\". Try another word.";
    } else {
        feedback.textContent = "Showing " + matches + " resource(s) for \"" + searchText + "\".";
    }
});