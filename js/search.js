const params = new URLSearchParams(window.location.search);

const query = params.get("q")?.trim() || "";

const resultsDiv = document.getElementById("results");
const searchInput = document.getElementById("search");

if (searchInput) {
    searchInput.value = query;

    searchInput.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;

        const value = e.target.value.trim();

        if (!value) {
            alert("Please enter a search term");
            return;
        }

        window.location.href =
            `search.html?q=${encodeURIComponent(value)}`;
    });
}

if (!query) {
    resultsDiv.innerHTML = `
        <div class="col-span-full text-center text-zinc-400 py-10">
            Search for a movie or TV show
        </div>
    `;
} else {
    loadSearch(query);
}

async function loadSearch(query) {
    try {
        const today = new Date();

        const data = await searchMulti(query);

        const filtered = (data.results || []).filter(item => {

            if (
                !item ||
                item.media_type === "person"
            ) {
                return false;
            }

            if (item.media_type === "movie") {

                if (!item.release_date) {
                    return false;
                }

                return new Date(item.release_date) <= today;
            }

            if (item.media_type === "tv") {

                if (!item.first_air_date) {
                    return false;
                }

                return new Date(item.first_air_date) <= today;
            }

            return false;
        });

        if (filtered.length === 0) {
            resultsDiv.innerHTML = `
                <div class="col-span-full text-center text-zinc-400 py-10">
                    No results found for "${query}"
                </div>
            `;
            return;
        }

        resultsDiv.innerHTML = filtered.map(item => {

            const title =
                item.title ||
                item.name ||
                "Unknown Title";

            const poster =
                item.poster_path
                    ? IMG + item.poster_path
                    : "https://placehold.co/500x750?text=No+Image";

            return `
                <a
                    href="details.html?id=${item.id}&type=${item.media_type}"
                    class="block hover:scale-105 transition"
                >
                    <img
                        src="${poster}"
                        alt="${title}"
                        class="w-full rounded-lg"
                    >

                    <h3 class="mt-2 line-clamp-1">
                        ${title}
                    </h3>
                </a>
            `;
        }).join("");

    } catch (err) {
        console.error(err);

        resultsDiv.innerHTML = `
            <div class="col-span-full text-center text-red-500 py-10">
                Failed to load search results.
            </div>
        `;
    }
}