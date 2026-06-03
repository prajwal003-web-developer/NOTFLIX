
(async()=>{
const p=new URLSearchParams(location.search);
const id=p.get('id');
const type=p.get('type');

const d=await details(type,id);

let html=`<div class="p-6">
<img class="w-full max-h-[500px] object-cover rounded" src="https://image.tmdb.org/t/p/original${d.backdrop_path}">
<h1 class="text-4xl mt-4">${d.title||d.name}</h1>
<p class="mt-3">${d.overview||''}</p>`;

if(type==='movie'){
 html+=`<a href="player.html?id=${id}&type=movie" class="bg-red-600 inline-block px-4 py-2 mt-4 rounded">Play Movie</a>`;
}else{
 const today=new Date();
 const seasons=(d.seasons||[]).filter(s=>
 s.season_number!==0 &&
 s.air_date &&
 new Date(s.air_date)<=today
 );

 for(const s of seasons){
  const sd=await season(id,s.season_number);
  html+=`<h2 class="text-2xl mt-8">Season ${s.season_number}</h2>`;

  sd.episodes.filter(ep=>
   ep.air_date && new Date(ep.air_date)<=today
  ).forEach(ep=>{
   html+=`
   <div class="border-b border-zinc-700 py-3">
   <p>E${ep.episode_number} - ${ep.name}</p>
   <a class="text-red-500"
   href="player.html?id=${id}&type=tv&season=${s.season_number}&episode=${ep.episode_number}">
   Play
   </a>
   </div>`;
  });
 }
}

html+='</div>';
document.getElementById('details').innerHTML=html;
})();
