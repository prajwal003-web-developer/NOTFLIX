
(async()=>{
 const data=await trending();
 const num = Math.floor(Math.random()*10)
 const hero=data.results[num];
 document.getElementById('hero').style.backgroundImage=`url(https://image.tmdb.org/t/p/original${hero.backdrop_path})`;
 document.getElementById('hero').style.backgroundSize='cover';

 document.getElementById('trending').innerHTML=
 data.results.map(x=>card(x,x.media_type==='tv'?'tv':'movie')).join('');

 document.getElementById('search').addEventListener('input',async e=>{
  if(!e.target.value)return;
  const s=await searchMulti(e.target.value);
  document.getElementById('trending').innerHTML=
  s.results.filter(x=>x.media_type!=='person')
  .map(x=>card(x,x.media_type)).join('');
 });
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