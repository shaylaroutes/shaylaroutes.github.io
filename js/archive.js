
console.log("Rip & Route: Archive system initialized.");

// Locate archive elements
const searchInput = document.getElementById("archive-query");
const clearButton = document.getElementById("clear-search");
const resultsCounter = document.getElementById("archive-results");
const articles = document.querySelectorAll(".article-entry");

// Filter archive records
function filterArchive() {
    const query = searchInput.value.toLowerCase().trim();
    let matchCount = 0;

    articles.forEach((article) => {
        const content = article.textContent.toLowerCase();
        const isMatch = content.includes(query);

        article.style.display = isMatch ? "" : "none";

        if (isMatch) {
            matchCount++;
        }
    });

    const recordLabel = matchCount === 1 ? "RECORD" : "RECORDS";

    resultsCounter.textContent =
        `[ ${matchCount} ${recordLabel} FOUND ]`;
}

// Search as the user types
searchInput.addEventListener("input", filterArchive);

// Reset search
clearButton.addEventListener("click", () => {
    searchInput.value = "";
    filterArchive();
    searchInput.focus();
});

// Initialize record count
filterArchive();
