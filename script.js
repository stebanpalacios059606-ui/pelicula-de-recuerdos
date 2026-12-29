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
memories.forEach((item)=>{
 const preload=new Image();
 preload.src=item.src;
 preload.onerror=()=>console.error("No se pudo cargar la foto:",item.src);
});
let current=0;
let timer=null;

function makeMosaic(){
 const old=frame.querySelector(".mosaic-layer");
 if(old) old.remove();
 const layer=document.createElement("div");
 layer.className="mosaic-layer";
 const cols=22,rows=16;
 for(let y=0;y<rows;y++){
  for(let x=0;x<cols;x++){
   const tile=document.createElement("span");
   tile.className="mosaic-tile";
   tile.style.left=(x/cols*100)+"%";
   tile.style.top=(y/rows*100)+"%";
   tile.style.width=(100/cols+.15)+"%";
   tile.style.height=(100/rows+.15)+"%";
   tile.style.backgroundImage='url("'+photo.src+'")';
   tile.style.backgroundSize=cols*100+"% "+rows*100+"%";
   tile.style.backgroundPosition=(x/(cols-1)*100)+"% "+(y/(rows-1)*100)+"%";
   tile.style.animationDelay=(Math.random()*.75)+"s";
   layer.appendChild(tile);
  }
 }
 frame.appendChild(layer);
 setTimeout(()=>layer.remove(),2100);
}
function showMemory(index){
 current=index;
 makeMosaic();
 setTimeout(()=>{
  photo.src=memories[index].src;
  caption.textContent=memories[index].text;
  counter.textContent=String(index+1).padStart(2,"0")+" / "+String(memories.length).padStart(2,"0");
  progress.style.width=((index+1)/memories.length*100)+"%";
 },850);
}
function nextMemory(){
 if(current<memories.length-1) showMemory(current+1);
 else{
  clearInterval(timer);
  movie.classList.add("hidden");
  ending.classList.remove("hidden");
 }
}
function begin(){
 clearInterval(timer);
 intro.classList.add("hidden");
 ending.classList.add("hidden");
 movie.classList.remove("hidden");
 current=0;
 photo.src=memories[0].src;
 caption.textContent=memories[0].text;
 counter.textContent="01 / "+String(memories.length).padStart(2,"0");
 progress.style.width=(100/memories.length)+"%";
 music.volume=.65;
 music.load();
 music.play().then(()=>{
  console.info("Música iniciada");
 }).catch((error)=>{
  console.error("No se pudo reproducir la música:",error);
  caption.textContent="No se pudo iniciar la música. Comprueba el volumen y vuelve a tocar Comenzar.";
 });
 timer=setInterval(nextMemory,PHOTO_TIME);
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
