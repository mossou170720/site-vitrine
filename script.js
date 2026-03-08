// RECHERCHE
function rechercher(){
let type = document.getElementById("type").value;
let ville = document.getElementById("ville").value;
let prix = parseInt(document.getElementById("prix").value) || Infinity;

let biens = document.querySelectorAll(".bien");
let resultat=0;

biens.forEach(bien=>{
let t = bien.getAttribute("data-type");
let v = bien.getAttribute("data-ville");
let p = parseInt(bien.getAttribute("data-prix"));
if((type==""||type==t)&&(ville==""||ville==v)&&(p<=prix)){
bien.style.display="block";
resultat++;
}else{bien.style.display="none";}
});
document.getElementById("aucun").style.display = (resultat==0)?"block":"none";
}

function resetRecherche(){
document.getElementById("type").value="";
document.getElementById("ville").value="";
document.getElementById("prix").value="";
document.querySelectorAll(".bien").forEach(b=>b.style.display="block");
document.getElementById("aucun").style.display="none";
}

// SLIDER FLUIDE
const track = document.querySelector('.slider-track');
const biens = document.querySelectorAll('.bien');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
let index=0;
let visibleCards=3;

function updateVisible(){
const width=window.innerWidth;
if(width<=576) visibleCards=1;
else if(width<=992) visibleCards=2;
else visibleCards=3;
}
updateVisible();
window.addEventListener('resize',updateVisible);

function slide(direction){
const cardWidth=biens[0].offsetWidth + 20;
if(direction==='next'){
index++;
if(index>biens.length-visibleCards) index=0;
}else{
index--;
if(index<0) index=biens.length-visibleCards;
}
track.style.transform=`translateX(${-cardWidth*index}px)`;
}

nextBtn.addEventListener('click',()=>slide('next'));
prevBtn.addEventListener('click',()=>slide('prev'));
setInterval(()=>slide('next'),4000);