const slides=document.querySelectorAll('.slide');
let idx=0;
function show(i){
slides.forEach(s=>s.classList.remove('active'));
slides[i].classList.add('active');
}
function nextSlide(){idx=(idx+1)%slides.length;show(idx);}
function prevSlide(){idx=(idx-1+slides.length)%slides.length;show(idx);}
setInterval(nextSlide,3000);

function openLetter(){
const text="cuman mau bilang i love you hehee ama jangan sedih-sedih mulu ntar cantiknya luntur aowkkwkokwkow...I LOVE YOU";
let out="",i=0;
const box=document.getElementById("letter");
box.innerHTML="";
const timer=setInterval(()=>{
 if(i>=text.length){clearInterval(timer);return;}
 out+=text[i++];
 box.innerHTML=out;
},35);
}

setInterval(()=>{
 const h=document.createElement('div');
 h.className='heart';
 h.textContent='❤️';
 h.style.left=Math.random()*100+'vw';
 document.body.appendChild(h);
 setTimeout(()=>h.remove(),8000);
},500);
