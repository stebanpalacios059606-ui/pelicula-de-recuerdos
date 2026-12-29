const intro=document.getElementById("intro");
const movie=document.getElementById("movie");
const ending=document.getElementById("ending");
const startButton=document.getElementById("startButton");
const replayButton=document.getElementById("replayButton");
const music=document.getElementById("backgroundMusic");
const photo=document.getElementById("memoryPhoto");
const frame=document.getElementById("photoFrame");
const caption=document.getElementById("memoryCaption");
const counter=document.getElementById("counter");
const progress=document.getElementById("progress");

// Cuando subas tus imágenes, nómbralas foto1.jpg, foto2.jpg, foto3.jpg...
const memories=[
  {src:"fotos/foto1.jpg",text:"Cada recuerdo tiene algo especial."},
  {src:"fotos/foto2.jpg",text:"Hay momentos que se quedan en el corazón."},
  {src:"fotos/foto3.jpg",text:"Y personas que hacen todo más bonito."},
  {src:"fotos/foto4.jpg",text:"Lo mejor de la historia todavía puede venir."},
  {src:"fotos/foto5.jpg",text:"Gracias por cada instante."},
  {src:"fotos/foto6.jpg",text:"Hay recuerdos que siempre brillan."},
  {src:"fotos/foto7.jpg",text:"Cada imagen guarda una historia."},
  {src:"fotos/foto8.jpg",text:"Y esta historia merece continuar."}
];
const PHOTO_TIME=5500;
let current=0;
let timer=null;
let started=false;

function showMemory(index){
  current=index;
  frame.classList.add("fade-out");
  setTimeout(()=>{
    photo.src=memories[index].src;
    caption.textContent=memories[index].text;
    counter.textContent=String(index+1).padStart(2,"0")+" / "+String(memories.length).padStart(2,"0");
    progress.style.width=((index+1)/memories.length*100)+"%";
    frame.classList.remove("fade-out");
  },900);
}
function nextMemory(){
  if(current<memories.length-1){showMemory(current+1)}
  else{clearInterval(timer);movie.classList.add("hidden");ending.classList.remove("hidden")}
}
function begin(){
  clearInterval(timer);
  intro.classList.add("hidden");
  ending.classList.add("hidden");
  movie.classList.remove("hidden");
  current=0;
  showMemory(0);
  music.volume=.65;
  music.play().catch(()=>{});
  timer=setInterval(nextMemory,PHOTO_TIME);
  started=true;
}
startButton.addEventListener("click",begin);
replayButton.addEventListener("click",begin);

const heartLayer=document.getElementById("hearts");
function makeHeart(){
  const heart=document.createElement("span");
  heart.className="floating-heart";
  heart.textContent=Math.random()>.35?"♥":"♡";
  heart.style.left=(Math.random()*100)+"%";
  heart.style.fontSize=(12+Math.random()*23)+"px";
  heart.style.animationDuration=(7+Math.random()*8)+"s";
  heart.style.setProperty("--drift",(Math.random()*100-50)+"px");
  heartLayer.appendChild(heart);
  setTimeout(()=>heart.remove(),16000);
}
setInterval(makeHeart,520);
for(let i=0;i<9;i++)setTimeout(makeHeart,i*260);
