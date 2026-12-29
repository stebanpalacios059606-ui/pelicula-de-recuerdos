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

const memories=[
 {src:"fotos/foto1.jpg",text:"Cada recuerdo tiene algo especial."},
 {src:"fotos/foto2.jpg",text:"Hay momentos que se quedan en el corazón."},
 {src:"fotos/foto3.jpg",text:"Y personas que hacen todo más bonito."},
 {src:"fotos/foto4.jpg",text:"Lo mejor de la historia todavía puede venir."},
 {src:"fotos/foto5.jpg",text:"Gracias por cada instante."},
 {src:"fotos/foto6.jpg",text:"Hay recuerdos que siempre brillan."},
 {src:"fotos/foto7.jpg",text:"Cada imagen guarda una historia."},
 {src:"fotos/foto8.jpg",text:"Y esta historia merece continuar."},
 {src:"fotos/foto9.jpg",text:"Un recuerdo más para guardar."},
 {src:"fotos/foto10.jpg",text:"Que nunca falten motivos para sonreír."},
 {src:"fotos/foto11.jpg",text:"Los momentos especiales viven para siempre."},
 {src:"fotos/foto12.png",text:"Y este recuerdo también es parte de nuestra historia."}
];
const PHOTO_TIME=8000;
let current=0;
let timer=null;
let changing=false;
let nextImage=null;

function preloadNext(index){
 if(index>=memories.length)return;
 const img=new Image();
 img.decoding="async";
 img.src=memories[index].src;
 nextImage=img;
}
function updateDetails(index){
 caption.textContent=memories[index].text;
 counter.textContent=String(index+1).padStart(2,"0")+" / "+String(memories.length).padStart(2,"0");
 progress.style.width=((index+1)/memories.length*100)+"%";
}
function makeMosaic(){
 const old=frame.querySelector(".mosaic-layer");
 if(old)old.remove();
 const width=frame.clientWidth;
 const height=frame.clientHeight;
 if(!width||!height)return;
 const layer=document.createElement("div");
 layer.className="mosaic-layer";
 // Menos piezas y sin filtros pesados: mantiene el efecto en celulares modestos.
 const cols=14,rows=10;
 const tileW=width/cols,tileH=height/rows;
 const fragment=document.createDocumentFragment();
 for(let y=0;y<rows;y++){
  for(let x=0;x<cols;x++){
   const tile=document.createElement("span");
   tile.className="mosaic-tile";
   tile.style.left=(x*tileW)+"px";
   tile.style.top=(y*tileH)+"px";
   tile.style.width=(tileW+1)+"px";
   tile.style.height=(tileH+1)+"px";
   tile.style.backgroundImage='url("'+photo.currentSrc+'")';
   tile.style.backgroundSize=width+"px "+height+"px";
   tile.style.backgroundPosition=(-x*tileW)+"px "+(-y*tileH)+"px";
   tile.style.animationDelay=(((x*7+y*11)%20)/100)+"s";
   fragment.appendChild(tile);
  }
 }
 layer.appendChild(fragment);
 frame.appendChild(layer);
 window.setTimeout(()=>layer.remove(),1550);
}
function showMemory(index){
 if(changing)return;
 changing=true;
 makeMosaic();
 window.setTimeout(()=>{
  photo.src=memories[index].src;
  updateDetails(index);
  preloadNext(index+1);
  changing=false;
 },120);
}
function nextMemory(){
 if(current<memories.length-1){
  current++;
  showMemory(current);
 }else{
  clearInterval(timer);
  timer=null;
  movie.classList.add("hidden");
  ending.classList.remove("hidden");
 }
}
function begin(){
 clearInterval(timer);
 current=0;
 changing=false;
 intro.classList.add("hidden");
 ending.classList.add("hidden");
 movie.classList.remove("hidden");
 photo.src=memories[0].src;
 updateDetails(0);
 preloadNext(1);
 music.volume=.7;
 music.currentTime=0;
 const playPromise=music.play();
 if(playPromise&&playPromise.catch){
  playPromise.catch(error=>{
   console.error("Error de música:",error);
   caption.textContent="La música no pudo reproducirse. Toca el botón de nuevo o revisa el volumen.";
  });
 }
 timer=setInterval(nextMemory,PHOTO_TIME);
}
photo.addEventListener("error",()=>{
 caption.textContent="No se pudo cargar esta foto. Revisa el archivo en la carpeta fotos.";
});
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
 window.setTimeout(()=>heart.remove(),16000);
}
window.setInterval(makeHeart,850);
for(let i=0;i<6;i++)window.setTimeout(makeHeart,i*300);
