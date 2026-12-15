const search = document.getElementById("search");
const cards = document.querySelectorAll(".card");

search.addEventListener("input", function() {

    const keyword = search.value.toLowerCase();

    cards.forEach(function(card) {

        const content = card.innerText.toLowerCase();

        if (content.includes(keyword)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});