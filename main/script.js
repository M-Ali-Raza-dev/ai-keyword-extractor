function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function copy(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!'));}
const STOP = new Set('a an the and or but if of to in on for with at by from is are was were be been being have has had do does did i you he she it we they this that these those not no will would should can could may might'.split(' '));
document.getElementById('go').onclick = () => {
  const t = document.getElementById('text').value.toLowerCase();
  if(!t.trim()) return toast('Enter text');
  const words = t.replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w => w.length > 3 && !STOP.has(w));
  const freq = {}; words.forEach(w => freq[w] = (freq[w]||0)+1);
  const top = Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,25);
  const max = top[0]?.[1] || 1;
  document.getElementById('out').innerHTML = top.map(([w,c])=>\<div class="output-item"><div style="flex:1"><div style="display:flex;justify-content:space-between"><strong>\</strong><span class="muted">\x</span></div><div class="bar"><div class="bar-fill" style="width:\%"></div></div></div></div>\).join('');
};