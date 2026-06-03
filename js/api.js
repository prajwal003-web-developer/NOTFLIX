
async function tmdb(url){
 const r=await fetch('https://api.themoviedb.org/3'+url,HEADERS);
 return r.json();
}
const trending=()=>tmdb('/trending/all/week');
const movies=()=>tmdb('/movie/popular');
const tvshows=()=>tmdb('/tv/popular');
const searchMulti=q=>tmdb('/search/multi?query='+encodeURIComponent(q));
const details=(t,id)=>tmdb(`/${t}/${id}`);
const season=(id,s)=>tmdb(`/tv/${id}/season/${s}`);



function card(item,type){
 return `<a href="details.html?id=${item.id}&type=${type}" class="block">
 <img class="rounded-lg" src="${IMG+item.poster_path}">
 <p class="mt-2">${item.title||item.name}</p></a>`;
}
