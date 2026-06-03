
(async()=>{
 const data=await movies();
 const num = Math.floor(Math.random()*10)
 const hero=data.results[num];
 document.getElementById('hero').style.backgroundImage=`url(https://image.tmdb.org/t/p/original${hero.backdrop_path})`;
 results.innerHTML=data.results.map(x=>card(x,'movie')).join('');
})();
const searchInput = document.getElementById("search");

if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {

        if (e.key !== "Enter") return;

        const query = e.target.value.trim();

        // Empty search
        if (!query) {
            alert("Please enter a search term");
            return;
        }

        location.href =
            `search.html?q=${encodeURIComponent(query)}`;
    });
}