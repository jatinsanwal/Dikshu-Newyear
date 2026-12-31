const screens = [...document.querySelectorAll(".screen")];
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const startBtn = document.getElementById("startBtn");
const counter = document.getElementById("counter");
const progressFill = document.getElementById("progressFill");
const navHint = document.getElementById("navHint");
const music = document.getElementById("bgMusic");
const soundBtn = document.getElementById("soundBtn");
const soundLabel = document.getElementById("soundLabel");
let current = 0;
let musicOn = false;

const labels = ["WELCOME","INTRODUCTION","SCHOOL MEMORY","FAREWELL","BADMINTON","KINDNESS","RECENT MEMORY","A LITTLE REQUEST"];
const hints = ["A little journey, one page at a time","A little introduction","A memory from school","A day I still remember","A little game, a lasting memory","A moment of kindness","A more recent memory","One little request"];

function showScreen(index){
  current = Math.max(0, Math.min(index, screens.length - 1));
  screens.forEach((screen,i)=>{
    screen.classList.toggle("active", i === current);
    screen.setAttribute("aria-hidden", i === current ? "false" : "true");
  });
  counter.textContent = labels[current];
  progressFill.style.width = `${(current/(screens.length-1))*100}%`;
  prevBtn.disabled = current === 0;
  nextBtn.textContent = current === screens.length-1 ? "Back to beginning ↺" : (current === 0 ? "Begin →" : "Next memory →");
  navHint.textContent = hints[current];
  window.scrollTo({top:0,behavior:"smooth"});
}
function next(){ showScreen(current === screens.length-1 ? 0 : current+1); }
function previous(){ showScreen(Math.max(0,current-1)); }
async function startMusic(){
  try{
    music.volume = 0.28;
    await music.play();
    musicOn = true;
    soundLabel.textContent = "Music on";
    soundBtn.setAttribute("aria-label","Turn music off");
  }catch(err){
    soundLabel.textContent = "Tap for music";
  }
}
function toggleMusic(){
  if(musicOn){
    music.pause(); musicOn = false; soundLabel.textContent = "Music off";
    soundBtn.setAttribute("aria-label","Turn music on");
  }else{ startMusic(); }
}
startBtn.addEventListener("click", async()=>{ await startMusic(); showScreen(1); });
nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", previous);
soundBtn.addEventListener("click", toggleMusic);
document.getElementById("brandMark").addEventListener("click",(e)=>{e.preventDefault();showScreen(0);});
document.addEventListener("keydown",(e)=>{
  if(e.key==="ArrowRight") next();
  if(e.key==="ArrowLeft") previous();
});
const sparkleLayer = document.querySelector(".sparkle-layer");
for(let i=0;i<26;i++){
  const s=document.createElement("span");
  s.className="sparkle";s.textContent=i%3===0?"✦":"·";
  s.style.left=`${Math.random()*100}%`;
  s.style.top=`${Math.random()*100}%`;
  s.style.setProperty("--dur",`${3+Math.random()*5}s`);
  s.style.setProperty("--delay",`${Math.random()*5}s`);
  sparkleLayer.appendChild(s);
}
showScreen(0);
