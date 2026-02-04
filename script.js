const API_URL = "https://dummyjson.com/quotes/random";

let currentQuote = "";
let currentAuthor = "";

// Get quote
async function getQuote() {
    const quoteText = document.getElementById("quote");
    const authorText = document.getElementById("author");

    quoteText.textContent = "Loading quote...";
    authorText.textContent = "";

    try {
        let response = await fetch(API_URL);
        let data = await response.json();

        currentQuote = data.quote;
        currentAuthor = data.author;

        quoteText.textContent = `"${currentQuote}"`;
        authorText.textContent = `- ${currentAuthor}`;
    } catch (error) {
        quoteText.textContent = "Failed to load quote.";
        authorText.textContent = "";
        console.error(error);
    }
}

// Copy quote
function copyQuote() {
    const text = `"${currentQuote}" - ${currentAuthor}`;
    navigator.clipboard.writeText(text);
    alert("Quote copied!");
}

// Share quote
function shareQuote() {
    const text = `"${currentQuote}" - ${currentAuthor}`;

    if (navigator.share) {
        navigator.share({ title: "Quote", text: text });
    } else {
        alert("Sharing not supported.");
    }
}

// Toggle theme
function toggleTheme() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}

// Save favorite
function saveFavorite() {
    if (!currentQuote) return;

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favorites.push({
        quote: currentQuote,
        author: currentAuthor
    });

    localStorage.setItem("favorites", JSON.stringify(favorites));
    showFavorites();
}

// Delete favorite
function deleteFavorite(index) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    favorites.splice(index, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    showFavorites();
}

// Show favorites with search
function showFavorites() {
    const box = document.getElementById("favoritesBox");
    const searchText = document.getElementById("search").value.toLowerCase();

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let filtered = favorites.filter(f =>
        f.quote.toLowerCase().includes(searchText) ||
        f.author.toLowerCase().includes(searchText)
    );

    if (filtered.length === 0) {
        box.innerHTML = "<p>No matching favorites.</p>";
        return;
    }

    box.innerHTML = filtered.map((f, i) =>
        `<div class="favorite-item">
            "${f.quote}" - ${f.author}
            <button onclick="deleteFavorite(${i})">Delete</button>
        </div>`
    ).join("");
}

// Load on start
window.onload = () => {
    getQuote();
    showFavorites();
};
