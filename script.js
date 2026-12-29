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
let current=0,timer=null,changing=false,nextImage=null;
function preloadNext(index){
 if(index>=memories.length){nextImage=null;return;}
 const img=new Image();
 img.src=memories[index].src;
 if(img.decode)img.decode().catch(()=>{});
 nextImage=img;
}
function updateDetails(index){
 caption.textContent=memories[index].text;
 counter.textContent=String(index+1).padStart(2,"0")+" / 12";
 progress.style.width=((index+1)/12*100)+"%";
}
function makeMosaic(){
 const old=frame.querySelector(".mosaic-layer");
 if(old)old.remove();
 const w=frame.clientWidth,h=frame.clientHeight;
 if(!w||!h)return;
 const layer=document.createElement("div");
 layer.className="mosaic-layer";
 // 70 fragmentos: conserva el mosaico y reduce notablemente el trabajo gráfico.
 const cols=10,rows=7,tw=w/cols,th=h/rows,frag=document.createDocumentFragment();
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  const tile=document.createElement("i");
  tile.className="mosaic-tile";
  tile.style.cssText="left:"+(x*tw)+"px;top:"+(y*th)+"px;width:"+(tw+1)+"px;height:"+(th+1)+"px;background-image:url('"+photo.currentSrc+"');background-size:"+w+"px "+h+"px;background-position:"+(-x*tw)+"px "+(-y*th)+"px;--tile-x:"+((x+y)%2?10:-10)+"px;animation-delay:"+(((x*13+y*7)%12)/100)+"s";
  frag.appendChild(tile);
 }
 layer.appendChild(frag);frame.appendChild(layer);
 window.setTimeout(()=>layer.remove(),1250);
}
function showMemory(index){
 changing=true;
 makeMosaic();
 window.setTimeout(()=>{
  photo.src=memories[index].src;
  updateDetails(index);
  preloadNext(index+1);
  changing=false;
  timer=window.setTimeout(nextMemory,PHOTO_TIME);
 },100);
}
function nextMemory(){
 timer=null;
 if(current>=memories.length-1){
  movie.classList.add("hidden");
  ending.classList.remove("hidden");
  ending.scrollTop=0;
  return;
 }
 current++;
 showMemory(current);
}
function begin(){
 if(timer)clearTimeout(timer);
 timer=null;current=0;changing=false;
 intro.classList.add("hidden");
 ending.classList.add("hidden");
 movie.classList.remove("hidden");
 photo.src=memories[0].src;
 updateDetails(0);preloadNext(1);
 music.volume=.7;music.currentTime=0;
 const p=music.play();
 if(p&&p.catch)p.catch(e=>console.warn("No se pudo iniciar el audio",e));
 timer=window.setTimeout(nextMemory,PHOTO_TIME);
}
photo.addEventListener("error",()=>caption.textContent="No se pudo cargar esta foto. Revisa el archivo en la carpeta fotos.");
startButton.addEventListener("click",begin);
replayButton.addEventListener("click",begin);
const heartLayer=document.getElementById("hearts");
function makeHeart(){
 const heart=document.createElement("span");
 heart.className="floating-heart";heart.textContent=Math.random()>.35?"♥":"♡";
 heart.style.left=(Math.random()*100)+"%";
 heart.style.fontSize=(12+Math.random()*20)+"px";
 heart.style.animationDuration=(8+Math.random()*6)+"s";
 heart.style.setProperty("--drift",(Math.random()*80-40)+"px");
 heartLayer.appendChild(heart);
 window.setTimeout(()=>heart.remove(),14500);
}
window.setInterval(makeHeart,1600);
for(let i=0;i<4;i++)window.setTimeout(makeHeart,i*400);
