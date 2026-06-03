
const p=new URLSearchParams(location.search);
const id=p.get('id');
const type=p.get('type');
const season=p.get('season');
const episode=p.get('episode');

const iframe=document.getElementById('player');

if(type==='movie'){
 iframe.src=`https://web.nxsha.app/embed/movie/${id}`;
}else{
 iframe.src=`https://web.nxsha.app/embed/tv/${id}/${season}/${episode}`;
}
