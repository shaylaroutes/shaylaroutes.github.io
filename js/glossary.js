
// RIP & ROUTE — TECHNICAL GLOSSARY

document.addEventListener("DOMContentLoaded", async () => {

    const searchInput = document.getElementById("glossary-query");
    const clearButton = document.getElementById("glossary-clear");
    const resultsCounter = document.getElementById("glossary-results");
    const alphabetNav = document.getElementById("glossary-alphabet");
    const entriesContainer = document.getElementById("glossary-entries");

    let glossary = [];
    let activeLetter = "ALL";

    // LOAD TERMINOLOGY DATA

    try {
        const response = await fetch("data/glossary.json");

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        glossary = await response.json();

        glossary.sort((a, b) =>
            a.term.localeCompare(b.term)
        );

        buildAlphabet();
        renderGlossary();

        console.log(
            `Rip & Route: ${glossary.length} glossary records initialized.`
        );

    } catch (error) {
        console.error("Glossary initialization failed:", error);

        resultsCounter.textContent = "[ DATA UNAVAILABLE ]";

        entriesContainer.textContent =
            "Unable to load the terminology database.";
    }

    // BUILD ALPHABETICAL NAVIGATION

    function buildAlphabet() {

        const letters = [
            "ALL",
            ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        ];

        alphabetNav.replaceChildren();

        letters.forEach(letter => {

            const button = document.createElement("button");

            button.type = "button";
            button.textContent = letter;

            button.classList.toggle(
                "active",
                letter === activeLetter
            );

            button.setAttribute(
                "aria-pressed",
                String(letter === activeLetter)
            );

            button.disabled =
                letter !== "ALL" &&
                !glossary.some(entry =>
                    entry.term.toUpperCase().startsWith(letter)
                );

            button.addEventListener("click", () => {

                activeLetter = letter;

                buildAlphabet();
                renderGlossary();

                const selectedButton = [...alphabetNav.children]
                    .find(item => item.textContent === letter);

                selectedButton?.focus();
            });

            alphabetNav.appendChild(button);
        });
    }

    // FILTER AND RENDER TERMINOLOGY

    function renderGlossary() {

        const query = searchInput.value
            .trim()
            .toLowerCase();

        const filtered = glossary.filter(entry => {

            const searchableText = [
                entry.term,
                entry.category,
                entry.definition
            ].join(" ").toLowerCase();

            const matchesSearch =
                searchableText.includes(query);

            const matchesLetter =
                activeLetter === "ALL" ||
                entry.term.toUpperCase().startsWith(activeLetter);

            return matchesSearch && matchesLetter;
        });

        entriesContainer.replaceChildren();

        resultsCounter.textContent =
            `[ ${filtered.length} ${
                filtered.length === 1 ? "RECORD" : "RECORDS"
            } FOUND ]`;

        if (filtered.length === 0) {

            const message = document.createElement("p");

            message.textContent =
                "No matching terminology found.";

            entriesContainer.appendChild(message);

            return;
        }

        let currentLetter = "";

        filtered.forEach(entry => {

            const firstLetter =
                entry.term.charAt(0).toUpperCase();

            // CREATE LETTER HEADING

            if (firstLetter !== currentLetter) {

                currentLetter = firstLetter;

                const heading = document.createElement("h3");

                heading.className = "glossary-letter";
                heading.textContent = currentLetter;

                entriesContainer.appendChild(heading);
            }

            // CREATE DEFINITION ENTRY

            const article = document.createElement("article");

            article.className = "glossary-entry";

            const term = document.createElement("h3");
            term.textContent = entry.term;

            const category = document.createElement("span");
            category.className = "glossary-category";
            category.textContent = entry.category;

            const definition = document.createElement("p");
            definition.textContent = entry.definition;

            article.append(term, category, definition);

            entriesContainer.appendChild(article);
        });
    }

    // LIVE SEARCH

    searchInput.addEventListener("input", renderGlossary);

    // CLEAR SEARCH AND RESET FILTERS

    clearButton.addEventListener("click", () => {

        searchInput.value = "";
        activeLetter = "ALL";

        buildAlphabet();
        renderGlossary();

        searchInput.focus();
    });

});
