/* ---------- Пулы категорий (как раньше) ---------- */
/* Elementary */
const POOL_ELEM = {
  Animals:  ["🐶","🐱","🐭","🐹","🐰","🐻","🐼","🐯","🐸","🐵","🐥","🐢","🐠","🐟","🐬"],
  Insects:  ["🦋","🐝","🐞","🐜","🐛","🪲","🦗","🦟"],
  Fruits:   ["🍎","🍏","🍊","🍋","🍌","🍉","🍇","🍑","🍍","🥝"],
  Vegetables:["🥕","🥦","🥔","🌽"],
  Foods:    ["🍔","🍟","🍕","🌭","🥪"],
  Desserts: ["🍩","🍪","🍰","🧁","🍫","🍦","🍿","🥞","🧇"],
  Drinks:   ["🥤","🧃","🥛","🧋","🍵","☕"],
  "School/Study": ["📚","📖","📝","✏️","🖍️","🧮","📐","📏"],
  Toys:     ["🧸","🪁","🎲","🎯","🪀","🪄"],
  "Sports/Games": ["⚽","🏀","🏈","🎾","🏐","🏓","🏆"],
  Transport:["🚗","🚌","🚲","✈️","🚂","🛵"],
  Weather:  ["☀️","☁️","🌧️","❄️","⚡"],
  Nature:   ["🌸","🌼","🌻","🌷","🌳","🌲","🌴","🌊","🌙","⭐","🌈"],
  ArtMusic: ["🎨","🎵","🎤","🎧"],
  Jobs:     ["👩‍🏫","👨‍🏫","👩‍⚕️","👨‍⚕️","👩‍🍳","👨‍🍳","👮","👩‍🚒","👷","👩‍🔬","👨‍💻"],
  Colors:   ["🔴","🟠","🟡","🟢","🔵","🟣","🟤","⚫","⚪"],
  Emotions: ["😀","😢","😮"]
};
/* Intermediate */
const POOL_INT = {
  Insects:     ["🦋","🐝","🐞","🐜","🐛","🪲","🦗","🦟","🕷️"],
  Fruits:      ["🍎","🍏","🍊","🍋","🍌","🍉","🍑","🍍","🥭","🥝","🍐","🍈","🥥"],
  Berries:     ["🍓","🫐","🍒","🍇"],
  Vegetables:  ["🥕","🌽","🥦","🥔","🥑","🍅","🥒","🧅","🧄","🥬","🫑","🍆"],
  Meals:       ["🍔","🍟","🌮","🌯","🥙","🍝","🍜","🍣","🍕","🍲","🥘","🥟"],
  Desserts:    ["🍩","🍪","🍰","🧁","🍦","🍫","🍿","🍭","🍬","🍮","🥧","🥞","🧇"],
  Drinks:      ["🥤","🧃","☕","🍵","🥛","🧋"],
  "School/Study": ["📚","📖","📝","✏️","🧮","📐","📏","🎒","✂️","🖊️","📎"],
  Tech:        ["⌚","📱","💻","🖥️","🖨️","🎧","🎤","📷","🎥","🔭","🔬","🧪","⌨️","🖱️","🖲️","🔌","🔋","💿"],
  "Sports/Games": ["⚽","🏀","🏈","⚾","🎾","🏐","🏓","🏸","🎯","🎳","🏆","🎮","🕹️","🎲","♟️","🧩","🥏","🥍","🏏","🥊","🥋","🛼","⛳️","🏒"],
  Transport:   ["🚗","🚕","🚌","🚎","🚓","🚑","🚒","🚚","🚜","🚲","🛴","🛵","🏍️","🚂","✈️","⛵","🚁","🚄","🚆","🚠","🚤","🛶","🚢"],
  SeaAnimals:  ["🐙","🦑","🦀","🦞","🦐","🐟","🐠","🐡","🐳","🐬"],
  Weather:     ["☀️","☁️","🌧️","🌩️","❄️","🌪️","🌫️"],
  Nature:      ["🍁","🍂","🌾","🍄","🌵","🌳","🌲","🏔️","🏕️","🌈"],
  Space:       ["🌙","⭐","🌍","🌎","🌏","🪐","☄️","🌌","🛰️","🚀","🛸"],
  Tools:       ["🧰","🪛","🔧","🔨","⚙️","🔑","🪚","🪓","📦","🧹","🪣","🛠️","⛏️","🧲","🪜","🔩"],
  Landmarks:   ["🗽","🗼","⛩️","🏰","🏛️","⛲","🗿","🏯","🏟️","🗺️"],
  Party:       ["🎉","🎊","🎈","🎁","🎂","🥳","🎆","🎇"],
  Jobs:        ["👩‍🏫","👨‍🏫","👩‍⚕️","👨‍⚕️","👩‍🍳","👨‍🍳","👮","👩‍🚒","👷","👩‍🔬","👨‍💻","👩‍✈️","👩‍🚀","👩‍🌾","👩‍🎨","👩‍⚖️"],
  Colors:      ["🔴","🟠","🟡","🟢","🔵","🟣","🟤","⚫","⚪"],
  Emotions:    ["😀","😁","😭","🤔","🤩","😱","😬","😢","😮","😡","😴"]
};

/* ---------- Состояние / элементы ---------- */
let level = "elementary";
const menuView = document.getElementById("menuView");
const gameView = document.getElementById("gameView");
const backBtn  = document.getElementById("backBtn");
const bwBtn    = document.getElementById("bwBtn");
const goBtn    = document.getElementById("goBtn");
const nextBtn  = document.getElementById("nextBtn");
const board    = document.getElementById("board");
const levelBadge = document.getElementById("levelBadge");
const taskEl = document.getElementById("task");

/* ---------- Навигация ---------- */
document.querySelectorAll(".menu-card[data-level]").forEach(b=>{
  b.addEventListener("click",()=>{
    level = b.dataset.level; // "elementary" | "intermediate"
    levelBadge.textContent = "Level: " + (level==="elementary" ? "Elementary" : "Intermediate");
    // инструкция по уровню
    taskEl.textContent = (level==="elementary")
      ? "Find the odd one and explain why it doesn’t belong."
      : "Find the two odd ones and explain why they don’t belong.";
    // сетка
    board.classList.toggle("elementary", level==="elementary");
    board.classList.toggle("intermediate", level==="intermediate");
    // переход
    menuView.classList.remove("active");
    gameView.classList.add("active");
    resetBoard();
  });
});
backBtn.addEventListener("click",()=>{
  gameView.classList.remove("active");
  menuView.classList.add("active");
  document.body.classList.remove("bw");
  bwBtn.setAttribute("aria-pressed","false");
});

/* ---------- Black & White ---------- */
bwBtn.addEventListener("click", ()=>{
  const on = document.body.classList.toggle("bw");
  bwBtn.setAttribute("aria-pressed", on ? "true" : "false");
});

/* ---------- Управление раундом ---------- */
goBtn.addEventListener("click", ()=>{ buildRound(); goBtn.disabled=true; nextBtn.disabled=false; });
nextBtn.addEventListener("click", ()=>{ buildRound(); });

function resetBoard(){
  goBtn.disabled=false;
  nextBtn.disabled=true;
  board.innerHTML="";
  const count=(level==="elementary"?4:6);
  for(let i=0;i<count;i++){
    const c=document.createElement("div");
    c.className="cell";
    board.appendChild(c);
  }
}

/* ---------- Построение набора ---------- */
function buildRound(){
  board.innerHTML="";
  const pool = (level==="elementary") ? POOL_ELEM : POOL_INT;
  const catNames = Object.keys(pool);

  let chosen=[];
  let majorityCat=null;

  if(level==="elementary"){
    majorityCat = randItem(catNames);
    const otherCat = randItem(catNames.filter(c=>c!==majorityCat));
    chosen = [
      ...pickMany(pool[majorityCat],3),
      ...pickMany(pool[otherCat],1)
    ];
  }else{
    // 4 из одной + 2 «odd» (могут быть из одной или из двух разных категорий)
    majorityCat = randItem(catNames);
    const odd1 = randItem(catNames.filter(c=>c!==majorityCat));
    const odd2Pool = catNames.filter(c=>c!==majorityCat);
    const odd2 = randItem(Math.random()<0.5 ? [odd1] : odd2Pool.filter(c=>c!==odd1));
    chosen = [
      ...pickMany(pool[majorityCat],4),
      ...pickMany(pool[odd1],1),
      ...pickMany(pool[odd2],1)
    ];
  }

  chosen = shuffle(chosen);

  const count=(level==="elementary"?4:6);
  for(let i=0;i<count;i++){
    const emoji=chosen[i];
    const cell=document.createElement("button");
    cell.className="cell";
    cell.type="button";
    cell.textContent=emoji;
    cell.addEventListener("click", ()=>{
      const isOdd = isOddEmoji(emoji, chosen, pool);
      if(isOdd){
        cell.classList.add("correct");
      }else{
        cell.classList.add("wrong");
        setTimeout(()=>cell.classList.remove("wrong"),2000);
      }
    });
    board.appendChild(cell);
  }
}

/* ---------- Проверка «лишнего» ---------- */
function isOddEmoji(emoji,list,pool){
  const cat = findCategory(emoji,pool);
  const counts={};
  list.forEach(e=>{
    const c=findCategory(e,pool);
    counts[c]=(counts[c]||0)+1;
  });
  const mainCat = Object.entries(counts).sort((a,b)=>b[1]-a[1])[0][0];
  return cat!==mainCat;
}
function findCategory(emoji,pool){
  for(const k of Object.keys(pool)){ if(pool[k].includes(emoji)) return k; }
  return "—";
}

/* ---------- Утилиты ---------- */
function randItem(arr){return arr[Math.floor(Math.random()*arr.length)];}
function pickMany(arr,n){return shuffle([...arr]).slice(0, Math.min(n, arr.length));}
function shuffle(arr){return arr.sort(()=>Math.random()-0.5);}

/* ---------- init ---------- */
// меню активно по умолчанию