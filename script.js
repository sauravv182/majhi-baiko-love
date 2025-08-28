/* Helper: format numbers with commas */
const fmt = n => n.toLocaleString(undefined);

/* Build infinite scrolling rows */
const wall = document.querySelector('.wall');
const phrase = 'I love you so majhi Baiko';
const heart = '❤️';

/* Create N rows; each row has two identical tracks (A and B) so they loop seamlessly */
const ROWS = 10;               // number of horizontal rows
const PHRASES_PER_TRACK = 30;  // how many phrases per track (duplicated in A and B)

function makeRow(i){
  const row = document.createElement('div');
  row.className = 'row' + (i % 2 ? ' rtl' : '');
  // randomize speed a bit
  const dur = 30 + Math.random()*25;
  row.style.setProperty('--dur', dur + 's');

  const trackA = document.createElement('div');
  const trackB = document.createElement('div');
  trackA.className = 'marquee';
  trackB.className = 'marquee';

  const makeItem = () => {
    const span = document.createElement('span');
    span.className = 'item';
    span.innerHTML = `${heart} <span>${phrase}</span> <span class="heart-inline">💘</span>`;
    return span;
  };

  for(let k=0;k<PHRASES_PER_TRACK;k++){
    trackA.appendChild(makeItem());
    trackB.appendChild(makeItem());
  }

  row.appendChild(trackA);
  row.appendChild(trackB);
  return row;
}

for(let i=0; i<ROWS; i++){
  wall.appendChild(makeRow(i));
}

/* Live counter racing into the millions */
const counterEl = document.getElementById('count');
let shown = 0;
let target = 2_000_000 + Math.floor(Math.random()*1_000_000); // 2–3 million
let speed = 8000; // how many per second at start

function tick(ts){
  // Ease the speed down a bit over time so it feels natural
  speed *= 0.995;
  const increment = Math.max(1, Math.floor(speed * (1/60))); // assume ~60 FPS
  shown = Math.min(target, shown + increment);
  counterEl.textContent = fmt(shown);
  if(shown < target) requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* Sprinkle floating hearts in the background */
const bg = document.getElementById('bg-hearts');
function spawnHeart(){
  const h = document.createElement('div');
  h.className = 'heart';
  const startX = Math.random() * window.innerWidth;
  const size = 8 + Math.random()*18;
  h.style.width = size+'px';
  h.style.height = size+'px';
  h.style.left = startX+'px';
  h.style.top = '-30px';
  h.style.opacity = (0.5 + Math.random()*0.5).toFixed(2);

  const duration = 6000 + Math.random()*7000;
  const drift = (Math.random() - 0.5) * 120;

  bg.appendChild(h);
  const start = performance.now();

  function fall(t){
    const p = (t - start) / duration;
    const y = p * (window.innerHeight + 60);
    const x = startX + drift * Math.sin(p * Math.PI * 2);
    h.style.transform = `translate(${x - startX}px, ${y}px) rotate(45deg)`;
    if(p < 1){
      requestAnimationFrame(fall);
    }else{
      h.remove();
    }
  }
  requestAnimationFrame(fall);
}

// spawn hearts periodically
setInterval(spawnHeart, 160);

/* Optional tiny sound on click (can be muted) */
const pop = document.getElementById('pop');
const muteBtn = document.getElementById('muteBtn');
let muted = false;
muteBtn.addEventListener('click', () => {
  muted = !muted;
  muteBtn.setAttribute('aria-pressed', String(muted));
  muteBtn.textContent = muted ? '🔇' : '🔊';
});
window.addEventListener('click', () => {
  if(!muted && pop){
    try { pop.currentTime = 0; pop.play().catch(()=>{}); } catch(e){}
  }
}, {passive:true});