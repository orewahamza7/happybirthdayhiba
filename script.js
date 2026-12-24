const $=id=>document.getElementById(id);
const matrix=$("matrix"),mctx=matrix.getContext("2d");
const stars=$("stars"),sctx=stars.getContext("2d");
let w,h,dpr,columns=[],fontSize=11,matrixOn=false;
function resize(){
 dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;
 [matrix,stars].forEach(c=>{c.width=w*dpr;c.height=h*dpr;c.style.width=w+"px";c.style.height=h+"px";});
 mctx.setTransform(dpr,0,0,dpr,0,0);sctx.setTransform(dpr,0,0,dpr,0,0);
 columns=Array(Math.ceil(w/fontSize)).fill(0).map(()=>Math.random()*-h/fontSize);
 drawStars();
}
function drawStars(){
 sctx.clearRect(0,0,w,h);
 for(let i=0;i<115;i++){let x=Math.random()*w,y=Math.random()*h,r=Math.random()*1.15+.25;sctx.fillStyle=`rgba(255,255,255,${Math.random()*.7+.15})`;sctx.beginPath();sctx.arc(x,y,r,0,Math.PI*2);sctx.fill();}
}
addEventListener("resize",resize);resize();
const chars="HIBA♡ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
function matrixFrame(){
 if(!matrixOn)return;
 mctx.fillStyle="rgba(0,0,0,.10)";mctx.fillRect(0,0,w,h);
 mctx.font="bold 10px monospace";
 columns.forEach((y,i)=>{
   const ch=chars[Math.floor(Math.random()*chars.length)];
   mctx.fillStyle=Math.random()>.94?"#ff9acb":"rgba(255,48,145,"+(Math.random()*.6+.22)+")";
   mctx.fillText(ch,i*fontSize,y*fontSize);
   if(y*fontSize>h&&Math.random()>.975)columns[i]=0;
   columns[i]+=.55+Math.random()*.65;
 });
 requestAnimationFrame(matrixFrame);
}
function startMatrix(){matrixOn=true;matrix.style.opacity=1;matrixFrame();}
function stopMatrix(){matrixOn=false;matrix.style.opacity=0;mctx.clearRect(0,0,w,h);}
function addHeart(){
 const el=document.createElement("span");el.className="float-heart";el.textContent=Math.random()>.25?"♥":"♡";
 el.style.left=Math.random()*100+"%";el.style.fontSize=(8+Math.random()*12)+"px";
 el.style.animationDuration=(5+Math.random()*6)+"s";$("hearts").appendChild(el);
 setTimeout(()=>el.remove(),12000);
}
setInterval(addHeart,550);

const audio=new Audio("music.mp3");audio.loop=true;audio.preload="auto";
$("music").addEventListener("click",async()=>{
 try{if(audio.paused){await audio.play();$("music").textContent="Ⅱ";$("soundHint").textContent="NOW PLAYING";}else{audio.pause();$("music").textContent="♫";$("soundHint").textContent="TAP ♫ FOR MUSIC";}}
 catch(e){$("soundHint").textContent="MUSIC FILE NOT FOUND";}
});
let timers=[];
function later(fn,ms){timers.push(setTimeout(fn,ms));}
function scene(id){document.querySelectorAll(".scene").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");}
function makeParticleTitle(){
 const el=$("particleTitle");el.textContent="HAPPY BIRTHDAY HIBA";
 el.animate([{opacity:0,filter:"blur(12px)",letterSpacing:"18px"},{opacity:1,filter:"blur(0)",letterSpacing:"1px"}],{duration:2400,easing:"ease-out",fill:"forwards"});
}
const positions=[
 [39,0],[60,0],[20,12],[78,12],[7,31],[29,31],[51,31],[73,31],[15,52],[39,52],[62,52],[84,52],[27,72],[51,72],[73,72]
];
function buildHeart(){
 const wrap=$("heartCollage");
 const photoIndices=[1,2,3,4,5,6,7,2,1,5,3,7,4,6,1];
 positions.forEach((p,i)=>{
  const card=document.createElement("div");card.className="heart-photo";
  card.style.left=p[0]+"%";card.style.top=p[1]+"%";card.style.animationDelay=(i*.12)+"s";
  const img=document.createElement("img");img.src=`assets/hiba-${photoIndices[i]}.jpg`;img.alt="Hiba";
  card.appendChild(img);wrap.appendChild(card);
 });
}
buildHeart();
function runSequence(){
 $("tapCover").classList.add("hide");
 audio.play().then(()=>{$("music").textContent="Ⅱ";$("soundHint").textContent="NOW PLAYING";}).catch(()=>{});
 scene("countScene");startMatrix();
 let n=3;$("countNumber").textContent=n;
 [2,1].forEach((num,i)=>later(()=>{$("countNumber").textContent=num;},1000*(i+1)));
 later(()=>{scene("birthdayScene");$("countNumber").textContent="";},3200);
 later(()=>{makeParticleTitle();},3400);
 later(()=>{stopMatrix();scene("memoryScene");},7900);
 later(()=>{$("photoStage").classList.add("spread");},9000);
 later(()=>{$("photoStage").classList.add("fade");$("note").style.opacity="0";},11900);
 later(()=>{$("heartCollage").classList.add("show");},12600);
 later(()=>{$("note").style.opacity="1";$("note").innerHTML="Happy Birthday, Hiba <span>💕</span>";},14300);
}
$("start").addEventListener("click",runSequence);
