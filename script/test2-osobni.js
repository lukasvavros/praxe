(() => {
  'use strict';
  const WORKER_URL = 'https://arduino-test2.lukasvavros519.workers.dev';
  const PREVIEW = window.TEST2_PREVIEW === true;
  const STORAGE_KEY = 'praxe-test2-cloudflare-v1';
  const TOKEN_KEY = 'praxe-test2-session-v1';
  const EXPIRE_MS = 24 * 60 * 60 * 1000;
  const QUESTIONS = [{"id":"K01","type":"mc","prompt":"Jak funguje funkce setup() v Arduino programu?","options":["Spouští se v každém průchodu loop()","Provede se při spuštění nebo resetu, zpravidla jednou","Provede se jen když je rozsvícena LED","Pouze zobrazuje sériový monitor"],"max":1},{"id":"K02","type":"mc","prompt":"Co platí pro funkci loop()?","options":["Po setup() se opakuje stále dokola","Spustí se právě jednou před setup()","Slouží jen k deklaraci proměnných","Nahrává program do desky"],"max":1},{"id":"K03","type":"mc","prompt":"Co znamená označení GND?","options":["Digitální výstup 13","Vstup pro analogový senzor","Tlačítko pro ověření programu","Společný záporný bod zapojení"],"max":1},{"id":"K04","type":"mc","prompt":"Který příkaz nastaví pin 13 jako výstup?","options":["digitalWrite(13, OUTPUT);","delay(13);","pinMode(13, OUTPUT);","Serial.begin(13);"],"max":1},{"id":"K05","type":"mc","prompt":"Jak dlouho trvá delay(2000)?","options":["2 sekundy","2000 sekund","0,2 sekundy","20 sekund"],"max":1},{"id":"K06","type":"mc","prompt":"Který vývod běžné LED je obvykle kratší a vede na GND?","options":["Anoda","Katoda","Digitální pin D13","USB vývod"],"max":1},{"id":"K07","type":"mc","prompt":"Proč při připojení externí LED používáme sériový rezistor?","options":["Aby LED blikala rychleji","Aby ukládal program","Aby změnil GND na 5 V","Aby omezoval proud a chránil LED"],"max":1},{"id":"K08","type":"mc","prompt":"Co nastaví Serial.begin(9600)?","options":["Číslo digitálního pinu","Prodlevu 9600 sekund","Zahájí sériovou komunikaci rychlostí 9600 baudů","Počet bliknutí LED"],"max":1},{"id":"K09","type":"mc","prompt":"Který režim pinu zapne vnitřní pull-up rezistor pro tlačítko?","options":["INPUT_PULLUP","INPUT","OUTPUT","HIGH"],"max":1},{"id":"K10","type":"mc","prompt":"Jakou úroveň přečte digitalRead() u stisknutého tlačítka zapojeného mezi pin a GND při režimu INPUT_PULLUP?","options":["HIGH","1023","Nedefinovanou hodnotu","LOW"],"max":1},{"id":"K11","type":"mc","prompt":"Kam se připojí druhý kontakt tlačítka, když první vede na digitální pin D2 a používáme INPUT_PULLUP?","options":["Na +5 V","Na GND","Na pin VIN","Na analogový pin A0"],"max":1},{"id":"K12","type":"mc","prompt":"Jaký je hlavní rozdíl mezi digitálním a analogovým vstupem?","options":["Digitální vstup rozliší jen HIGH a LOW, analogový celou řadu hodnot","Digitální vstup měří napětí přesněji","Analogový vstup může číst jen tlačítko","Žádný, jsou to jen dvě jména pro totéž"],"max":1},{"id":"K13","type":"mc","prompt":"Co vrací funkce analogRead() na Arduino UNO?","options":["Napětí ve voltech jako desetinné číslo","Pouze HIGH nebo LOW","Celé číslo od 0 do 1023","Číslo pinu, který byl měřen"],"max":1},{"id":"K14","type":"mc","prompt":"Které piny Arduino UNO slouží jako analogové vstupy?","options":["D0 až D5","A0 až A7","D2 až D13","A0 až A5"],"max":1},{"id":"K15","type":"mc","prompt":"Co je potenciometr?","options":["Součástka s ručně měnitelným odporem","Součástka, která svítí podle proudu","Druh tlačítka s pamětí","Zdroj napětí 5 V"],"max":1},{"id":"K16","type":"mc","prompt":"Který vývod potenciometru se připojuje na analogový vstup Arduina?","options":["Libovolný krajní vývod","Oba krajní vývody současně","Střední vývod – jezdec","Žádný, nejdřív je třeba přidat další rezistor"],"max":1},{"id":"K17","type":"mc","prompt":"Hřídel správně zapojeného potenciometru je přibližně uprostřed dráhy. Jakou hodnotu přibližně vrátí analogRead()?","options":["0","512","255","1023"],"max":1},{"id":"K18","type":"mc","prompt":"K čemu slouží funkce map()?","options":["Vypíše hodnotu do sériového monitoru","Zapne vnitřní pull-up rezistor","Změří napětí na pinu","Přepočítá hodnotu z jednoho rozsahu do jiného"],"max":1},{"id":"K19","type":"mc","prompt":"V jakém pořadí se u běžného semaforu střídají fáze?","options":["Červená, červená + žlutá, zelená, žlutá","Červená, zelená, žlutá, zelená","Zelená, červená, žlutá, červená + žlutá","Červená, žlutá, zelená, červená + zelená"],"max":1},{"id":"K20","type":"mc","prompt":"Proč se ve fázi semaforu musí výslovně vypnout LED, které nemají svítit?","options":["LED se po příkazu delay() vždy vypne sama","Jinak by se program nepřeložil","Výstup si drží naposledy nastavený stav, LED sama nezhasne","Jinak by se přehřál rezistor"],"max":1},{"id":"K21","type":"mc","prompt":"Stačí pro tři LED semaforu jeden společný sériový rezistor?","options":["Ano, jeden rezistor stačí pro všechny","Ne, každá LED má vlastní sériový rezistor","Jen pro červenou LED","Rezistor se u semaforu nepoužívá"],"max":1},{"id":"E01","type":"error","prompt":"LED je připojená anodou přes rezistor na D7 a katodou na GND. V programu je jediná chyba. Klikni na chybný řádek a napiš správnou hodnotu.","code":"int led = 7;\nvoid setup() {\n  pinMode(led, INPUT);\n}\nvoid loop() {\n  digitalWrite(led, HIGH);\n  delay(1000);\n}","hint":"Správný režim pinu místo chybného režimu","max":2},{"id":"E02","type":"error","prompt":"Program má rozsvítit vestavěnou LED. V kódu je jeden překlep, kvůli kterému se nepřeloží.","code":"void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIG);\n  delay(1000);\n}","hint":"Správná konstanta místo chybného textu","max":2},{"id":"E03","type":"error","prompt":"Externí LED na D8 má trvale svítit. V jednom příkazu je místo zapnutí uveden opačný logický stav.","code":"void setup() {\n  pinMode(8, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(8, LOW);\n  delay(1000);\n}","hint":"Správná logická hodnota","max":2},{"id":"E04","type":"error","prompt":"Tlačítko je zapojené mezi pin D2 a GND, externí rezistor se nepoužívá. LED na D8 má svítit při stisku. V programu je jediná chyba v nastavení vstupu.","code":"void setup() {\n  pinMode(2, INPUT);\n  pinMode(8, OUTPUT);\n}\nvoid loop() {\n  if (digitalRead(2) == LOW) {\n    digitalWrite(8, HIGH);\n  } else {\n    digitalWrite(8, LOW);\n  }\n}","hint":"Správný režim pinu místo chybného režimu","max":2},{"id":"E05","type":"error","prompt":"Tlačítko je mezi D2 a GND a pin je správně nastavený jako INPUT_PULLUP. LED na D8 má svítit jen po dobu stisku tlačítka, program ji ale ovládá opačně. Najdi chybu v podmínce.","code":"void setup() {\n  pinMode(2, INPUT_PULLUP);\n  pinMode(8, OUTPUT);\n}\nvoid loop() {\n  if (digitalRead(2) == HIGH) {\n    digitalWrite(8, HIGH);\n  } else {\n    digitalWrite(8, LOW);\n  }\n}","hint":"Správná logická úroveň","max":2},{"id":"E06","type":"error","prompt":"Jezdec potenciometru je připojený na A0. Program má do sériového monitoru vypisovat jeho hodnotu, ale čte jiný pin.","code":"void setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  int hodnota = analogRead(A1);\n  Serial.println(hodnota);\n  delay(200);\n}","hint":"Správné označení pinu","max":2},{"id":"E07","type":"error","prompt":"Jezdec potenciometru je na A0 a program má vypisovat načtenou hodnotu. Program se nepřeloží, protože je jeden název funkce napsaný špatně (malá a velká písmena).","code":"void setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  int hodnota = analogread(A0);\n  Serial.println(hodnota);\n  delay(200);\n}","hint":"Správný název funkce","max":2},{"id":"E08","type":"error","prompt":"Semafor: červená LED je na D2, žlutá na D3, zelená na D4. V zelené fázi má svítit pouze zelená LED. Jeden příkaz je chybný.","code":"void setup() {\n  pinMode(2, OUTPUT);\n  pinMode(3, OUTPUT);\n  pinMode(4, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(2, LOW);\n  digitalWrite(3, HIGH);\n  digitalWrite(4, HIGH);\n  delay(3000);\n}","hint":"Správná logická hodnota","max":2},{"id":"E09","type":"error","prompt":"Semafor: červená LED na D2 má svítit tři sekundy, ostatní LED jsou zhasnuté. V programu je jediná chyba v čase.","code":"void setup() {\n  pinMode(2, OUTPUT);\n  pinMode(3, OUTPUT);\n  pinMode(4, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(2, HIGH);\n  digitalWrite(3, LOW);\n  digitalWrite(4, LOW);\n  delay(300);\n}","hint":"Správná doba v milisekundách","max":2},{"id":"E10","type":"error","prompt":"Tlačítko je mezi D2 a GND (INPUT_PULLUP), LED na D8 má svítit při stisku. Program se nepřeloží kvůli chybě v podmínce.","code":"void setup() {\n  pinMode(2, INPUT_PULLUP);\n  pinMode(8, OUTPUT);\n}\nvoid loop() {\n  if (digitalRead(2) = LOW) {\n    digitalWrite(8, HIGH);\n  } else {\n    digitalWrite(8, LOW);\n  }\n}","hint":"Správný operátor porovnání","max":2},{"id":"D01","type":"fill","prompt":"Doplň tři části programu tak, aby vestavěná LED svítila 1 s a potom 1 s nesvítila.","code":"void setup() {\n  pinMode(13, {{1}});\n}\nvoid loop() {\n  digitalWrite(13, {{2}});\n  delay({{3}});\n  digitalWrite(13, LOW);\n  delay(1000);\n}","max":3},{"id":"D02","type":"fill","prompt":"Doplň příkazy pro zapnutí vestavěné LED na D13 a čekání 2 s.","code":"void setup() {\n  pinMode({{1}}, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, {{2}});\n  delay({{3}});\n}","max":3},{"id":"D03","type":"fill","prompt":"Tlačítko je mezi D2 a GND, LED na D8 má svítit jen při stisku. Doplň tři místa v programu.","code":"void setup() {\n  pinMode(2, {{1}});\n  pinMode(8, OUTPUT);\n}\nvoid loop() {\n  if (digitalRead(2) == {{2}}) {\n    digitalWrite(8, HIGH);\n  } else {\n    digitalWrite(8, {{3}});\n  }\n}","max":3},{"id":"D04","type":"fill","prompt":"Jezdec potenciometru je na A0. Doplň program, který každých 200 ms vypíše načtenou hodnotu do sériového monitoru, každou na nový řádek.","code":"void setup() {\n  Serial.begin({{1}});\n}\nvoid loop() {\n  int hodnota = {{2}}(A0);\n  Serial.{{3}}(hodnota);\n  delay(200);\n}","max":3},{"id":"D05","type":"fill","prompt":"Doplň příkaz, který převede hodnotu z potenciometru (0 až 1023) na prodlevu 100 až 1000 ms.","code":"void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\nvoid loop() {\n  int hodnota = analogRead(A0);\n  int prodleva = {{1}}(hodnota, 0, {{2}}, 100, {{3}});\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(prodleva);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(prodleva);\n}","max":3},{"id":"D06","type":"fill","prompt":"Doplň první tři fáze semaforu (červená D2, žlutá D3, zelená D4): červená 3 s, červená se žlutou 1 s, zelená 3 s.","code":"void setup() {\n  pinMode(2, OUTPUT);\n  pinMode(3, OUTPUT);\n  pinMode(4, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(2, HIGH);\n  digitalWrite(3, LOW);\n  digitalWrite(4, LOW);\n  delay({{1}});\n  digitalWrite(3, {{2}});\n  delay(1000);\n  digitalWrite(2, {{3}});\n  digitalWrite(3, LOW);\n  digitalWrite(4, HIGH);\n  delay(3000);\n}","max":3},{"id":"S01","type":"open","prompt":"Vysvětli rozdíl mezi tlačítky Ověřit a Nahrát v Arduino IDE. Co musí být vybrané před nahráním a co zkontroluješ, když se nahrání nezdaří?","max":4},{"id":"S02","type":"open","prompt":"Vysvětli, jak zapojíš tlačítko k Arduinu a LED na D8 tak, aby LED svítila jen při stisku. Uveď režim vstupního pinu, kam vedou kontakty tlačítka a proč stisknuté tlačítko vrací LOW.","max":4},{"id":"S03","type":"open","prompt":"Popiš zapojení potenciometru k Arduinu a vysvětli, co vrací analogRead(A0) a v jakém rozsahu.","max":4},{"id":"S04","type":"open","prompt":"Popiš program semaforu se třemi LED: na jakých pinech jsou LED, jaké jsou fáze a jak dlouho trvají. Proč se v každé fázi musí ostatní LED vypnout?","max":4},{"id":"W11","type":"draw","group":"semafor","prompt":"Nakresli zapojení semaforu ze tří externích LED: červená na D2, žlutá na D3, zelená na D4. Každá LED má vlastní sériový rezistor 220–330 Ω a všechny katody jsou propojeny s GND.","max":5,"required":{"led":3,"resistor":3}},{"id":"W12","type":"draw","group":"semafor","prompt":"Nakresli zapojení semaforu ze tří externích LED: červená na D5, žlutá na D6, zelená na D7. Každá LED má vlastní sériový rezistor 220–330 Ω a všechny katody jsou propojeny s GND.","max":5,"required":{"led":3,"resistor":3}},{"id":"W13","type":"draw","group":"semafor","prompt":"Nakresli zapojení semaforu ze tří externích LED: červená na D8, žlutá na D9, zelená na D10. Každá LED má vlastní sériový rezistor 220–330 Ω a všechny katody jsou propojeny s GND.","max":5,"required":{"led":3,"resistor":3}},{"id":"W21","type":"draw","group":"tlacitko","prompt":"Nakresli zapojení tlačítka a LED: tlačítko mezi pin D2 a GND (bez externího rezistoru), LED anodou přes rezistor 220 Ω na D8 a katodou na GND.","max":5,"required":{"led":1,"resistor":1,"button":1}},{"id":"W22","type":"draw","group":"tlacitko","prompt":"Nakresli zapojení tlačítka a LED: tlačítko mezi pin D4 a GND (bez externího rezistoru), LED anodou přes rezistor 330 Ω na D10 a katodou na GND.","max":5,"required":{"led":1,"resistor":1,"button":1}},{"id":"W23","type":"draw","group":"tlacitko","prompt":"Nakresli zapojení tlačítka a LED: tlačítko mezi pin D7 a GND (bez externího rezistoru), LED anodou přes rezistor 220 Ω na D3 a katodou na GND.","max":5,"required":{"led":1,"resistor":1,"button":1}},{"id":"W31","type":"draw","group":"prepinani","prompt":"Nakresli zapojení přepínání LED tlačítkem: tlačítko mezi pin D2 a GND (bez externího rezistoru), červená LED přes vlastní rezistor na D8, zelená LED přes vlastní rezistor na D9, obě katody na GND.","max":5,"required":{"led":2,"resistor":2,"button":1}},{"id":"W32","type":"draw","group":"prepinani","prompt":"Nakresli zapojení přepínání LED tlačítkem: tlačítko mezi pin D4 a GND (bez externího rezistoru), červená LED přes vlastní rezistor na D10, zelená LED přes vlastní rezistor na D11, obě katody na GND.","max":5,"required":{"led":2,"resistor":2,"button":1}},{"id":"W41","type":"draw","group":"potenciometr","prompt":"Nakresli zapojení potenciometru: jeden krajní vývod na 5 V, druhý krajní vývod na GND a střední vývod (jezdec) na analogový vstup A0.","max":5,"required":{"potentiometer":1}},{"id":"W42","type":"draw","group":"potenciometr","prompt":"Nakresli zapojení potenciometru: jeden krajní vývod na 5 V, druhý krajní vývod na GND a střední vývod (jezdec) na analogový vstup A1.","max":5,"required":{"potentiometer":1}},{"id":"W43","type":"draw","group":"potenciometr","prompt":"Nakresli zapojení potenciometru: jeden krajní vývod na 5 V, druhý krajní vývod na GND a střední vývod (jezdec) na analogový vstup A2.","max":5,"required":{"potentiometer":1}}];
  const byId = new Map(QUESTIONS.map(q => [q.id, q]));
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let state = null;
  const clone = o => JSON.parse(JSON.stringify(o));
  const fmtDate = d => (d || '').split('-').reverse().join('. ');
  const shuffle = a => { a = [...a]; for (let i=a.length-1;i>0;i--) {const n=Math.floor(Math.random()*(i+1));[a[i],a[n]]=[a[n],a[i]];} return a; };
  const choose = (type,n) => shuffle(QUESTIONS.filter(q => q.type === type)).slice(0,n).map(q=>q.id);
  function pick() {
    const drawGroup = g => shuffle(QUESTIONS.filter(q=>q.type==='draw' && q.group===g)).slice(0,1).map(q=>q.id);
    return [...choose('mc',6), ...choose('error',3), ...choose('fill',3),
      ...drawGroup('semafor'), ...drawGroup('tlacitko'), ...drawGroup('prepinani'), ...drawGroup('potenciometr'),
      ...choose('open',1)];
  }
  function load() {
    try {
      const obj=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
      if(obj && Date.now()-obj.created < EXPIRE_MS && Array.isArray(obj.ids) && obj.ids.length===17) return obj;
    } catch (_) { /* prohlížeč může místní úložiště blokovat */ }
    return null;
  }
  function save() {
    try {localStorage.setItem(STORAGE_KEY,JSON.stringify(state));} catch (_) {status('Nepodařilo se průběžně uložit odpovědi. Zkontroluj místo v prohlížeči.',true);}
  }
  function status(msg,bad=false) { const e=$('exam-status');if(!e)return;e.textContent=msg;e.classList.toggle('err',bad); }
  function current() {return state;}
  function answer(id) {if(!state.answers[id])state.answers[id]={};return state.answers[id];}
  function mark() {
    if(!state)return;
    const answered=state.ids.filter(id=>{
      const q=byId.get(id), a=state.answers[id]||{};
      if(q.type==='mc')return a.choice!==undefined && a.choice!=='';
      if(q.type==='error')return !!a.line && !!(a.fix||'').trim();
      if(q.type==='fill')return [1,2,3].every(n=>(a['b'+n]||'').trim());
      if(q.type==='open')return !!(a.text||'').trim();
      if(q.type==='draw')return (a.components||[]).length>0 && (a.wires||[]).length>0;
      return false;
    }).length;
    $('progress-label').textContent=`Vyplněno ${answered} ze 17 úloh`;
    $('progress-bar').style.width=(answered/17*100)+'%';
  }
  function makeTextCode(code){return `<pre class="code"><code>${esc(code)}</code></pre>`;}
  function questionMarkup(q,n){
    let body='';
    const a=answer(q.id);
    if(q.type==='mc'){
      body=`<div class="choices">${q.options.map((opt,i)=>`<label class="choice"><input type="radio" name="choice-${q.id}" value="${i}" ${String(a.choice)===String(i)?'checked':''}> <span>${esc(opt)}</span></label>`).join('')}</div>`;
    } else if(q.type==='error'){
      body=`<p class="hint">Klikni na <strong>jeden chybný řádek</strong> a napiš opravenou hodnotu nebo celý opravený řádek. Za každý krok 1 bod.</p><div class="code-lines">${q.code.split('\n').map((line,i)=>`<button type="button" data-line="${i+1}" class="code-line ${Number(a.line)===i+1?'selected':''}"><b class="ln">${String(i+1).padStart(2,'0')}</b><code>${esc(line)||' '}</code></button>`).join('')}</div><label class="input-line">${esc(q.hint||'Správná oprava')}<input type="text" data-fix value="${esc(a.fix||'')}" autocomplete="off" spellcheck="false"></label>`;
    } else if(q.type==='fill'){
      body=`<div class="code fill-code">${q.code.split(/(\{\{[123]\}\})/g).map(part=>{const m=part.match(/^\{\{([123])\}\}$/);if(!m)return esc(part);const n=m[1];return `<input class="code-blank" aria-label="Doplnění ${n}" data-blank="${n}" type="text" spellcheck="false" autocomplete="off" value="${esc(a['b'+n]||'')}">`;}).join('')}</div><p class="hint">Každé správně doplněné místo = 1 bod. Dodrž velká/malá písmena jazyka Arduino.</p>`;
    } else if(q.type==='open'){
      body=`<textarea class="free-answer" data-free rows="6" placeholder="Napiš svoji odpověď…">${esc(a.text||'')}</textarea>`;
    } else if(q.type==='draw') {
      const needed=q.required||{};
      const labels={led:'LED',resistor:'rezistor',button:'tlačítko',potentiometer:'potenciometr'};
      const list=Object.entries(needed).map(([k,n])=>`${n}× ${labels[k]||k}`).join(', ');
      body=`<p class="hint">Dokresli zapojení na podkladu Arduino UNO. Potřebuješ <strong>${list}</strong>. Každá externí LED má vlastní sériový rezistor. Za schéma lze získat 5 bodů.</p>
      <section class="test3-sketch" aria-label="Kreslení zapojení">
        <div class="test3-component-tools"><strong>Vložit součástku:</strong> <button type="button" data-symbol-add="led">LED</button> <button type="button" data-symbol-add="resistor">Rezistor</button> <button type="button" data-symbol-add="button">Tlačítko</button> <button type="button" data-symbol-add="pot">Potenciometr</button> <button type="button" data-symbol-action="rotate">↻ Otočit</button> <button type="button" data-symbol-action="delete">Smazat součástku</button></div>
        <div class="test3-draw-tools"><button type="button" data-draw-tool="move">Přesunout součástky</button><button type="button" data-draw-tool="line" aria-pressed="true">Čára</button><button type="button" data-draw-tool="erase">Guma</button><button type="button" data-draw-action="undo">↶ Zpět</button><button type="button" data-draw-action="clear">Vymazat</button>
          <label>Barva vodiče <input type="color" data-draw-color value="#e55345"></label><label><input type="checkbox" data-draw-orthogonal checked> Jen vodorovně / svisle</label>
        </div>
        <div class="test3-canvas-scroller"><div class="test3-canvas-board" data-draw-board style="width:${BOARD_W}px;height:${BOARD_H}px">
          <img class="test3-board-image" style="width:${BOARD_W}px;height:${BOARD_H}px" src="${BOARD_URL}" alt="Arduino UNO s označenými piny" draggable="false">
          <div class="test3-symbol-layer" data-symbol-layer></div><canvas class="test3-draw-canvas" width="${BOARD_W}" height="${BOARD_H}" style="width:${BOARD_W}px;height:${BOARD_H}px" aria-label="Kreslení vodičů Arduino UNO"></canvas>
        </div></div>
        <p class="hint" data-draw-status role="status">Nejprve vlož a přesuň součástky, potom táhni vodiče od vývodu k vývodu.</p>
      </section>`;
    }
    const names={mc:'Znalosti',error:'Najdi chybu',fill:'Doplň kód',open:'Vysvětli',draw:'Nakresli zapojení'};
    return `<article class="question-card" data-qid="${q.id}" data-type="${q.type}"><div class="qhead"><span class="qnumber">${n}</span><div><div class="qmeta">${names[q.type]} · ${q.max} ${q.max===1?'bod':'bodů'} · ${esc(q.id)}</div><h3>${esc(q.prompt)}</h3></div></div>${body}</article>`;
  }
  function render(){
    if(!state)return;
    $('student').value=state.name;
    $('date').value=state.date;
    $('student-name').textContent=state.name;
    $('student-date').textContent=fmtDate(state.date);
    $('questions').innerHTML=state.ids.map((id,i)=>questionMarkup(byId.get(id),i+1)).join('');
    $('paper').hidden=false;
    $('generation').hidden=true;
    $('submit').disabled=!!state.submitted || PREVIEW;
    if(state.submitted){$('sent-result').hidden=false;$('sent-result').textContent='Tento test již byl odevzdán.';}
    document.querySelectorAll('[data-type="draw"]').forEach(card=>init(card));
    mark();
    status('Osobní varianta je připravena.');
  }
  function bindAnswers(){
    $('questions').addEventListener('input',ev=>{
      const card=ev.target.closest('[data-qid]');if(!card||!state || state.submitted)return;
      const a=answer(card.dataset.qid), t=ev.target;
      if(t.matches('[data-fix]'))a.fix=t.value;
      else if(t.matches('[data-blank]'))a['b'+t.dataset.blank]=t.value;
      else if(t.matches('[data-free]'))a.text=t.value;
      else if(t.matches('input[type="radio"]'))a.choice=t.value;
      save();mark();
    });
    $('questions').addEventListener('change',ev=>{
      const card=ev.target.closest('[data-qid]');if(!card||!state||state.submitted)return;
      if(ev.target.matches('input[type="radio"]')){answer(card.dataset.qid).choice=ev.target.value;save();mark();}
    });
    $('questions').addEventListener('click',ev=>{
      const line=ev.target.closest('button[data-line]');
      if(!line||!state||state.submitted)return;
      const card=line.closest('[data-qid]');answer(card.dataset.qid).line=Number(line.dataset.line);
      card.querySelectorAll('button[data-line]').forEach(b=>b.classList.toggle('selected',b===line));save();mark();
    });
  }
  // Kreslení zapojení. Deska i součástky jsou pevné SVG přímo v tomto souboru,
  // 1 : 1 k plátnu 1080 × 660. Všechny vývody leží na mřížce 20 px.
  const GRID = 10, PIN_SNAP = 12, BOARD_W = 900, BOARD_H = 560;
  const svgUrl = (w, h, box, body) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box}">${body}</svg>`);

  // Menší deska: rozteč vývodů 30 px, všechny vývody leží na mřížce 10 px.
  const ROW = i => 80 + 30 * i;
  const LEFT_PINS = [['RESET',0],['RESET2',1],['AREF',2],['ioref',3],['A0',5],['A1',6],['A2',7],['A3',8],['A4/SDA',9],['A5/SCL',10],['N/C',12]].map(([n,r]) => [n, ROW(r)]);
  const RIGHT_PINS = ['D0/RX','D1/TX','D2','D3 PWM','D4','D5 PWM','D6 PWM','D7','D8','D9 PWM','D10 PWM/SS','D11 PWM/MOSI','D12/MISO','D13/SCK'].map((name,i) => [name, ROW(i)]);
  const TOP_PINS = [['3V3',150],['5V',210],['VIN',270]];
  const BOARD_PINS = [
    ...LEFT_PINS.map(([,y]) => ({x:60,y})), ...RIGHT_PINS.map(([,y]) => ({x:370,y})),
    ...TOP_PINS.map(([,x]) => ({x,y:10})), {x:210,y:530}
  ];
  function boardSvgBody() {
    let fine = '', coarse = '';
    for (let x = 0; x <= BOARD_W; x += 10) { const d = `M${x} 0V${BOARD_H}`; if (x % 50) fine += d; else coarse += d; }
    for (let y = 0; y <= BOARD_H; y += 10) { const d = `M0 ${y}H${BOARD_W}`; if (y % 50) fine += d; else coarse += d; }
    const pins = LEFT_PINS.map(([,y]) => `M60 ${y}H90`).join('') + RIGHT_PINS.map(([,y]) => `M340 ${y}H370`).join('')
      + TOP_PINS.map(([,x]) => `M${x} 10V40`).join('') + 'M210 510V530';
    const text = (x, y, value, anchor, extra = '') => `<text x="${x}" y="${y}" text-anchor="${anchor}" ${extra}>${value}</text>`;
    const labels = LEFT_PINS.map(([n,y]) => text(98, y + 4, n, 'start')).join('')
      + RIGHT_PINS.map(([n,y]) => text(332, y + 4, n, 'end')).join('')
      + TOP_PINS.map(([n,x]) => text(x, 58, n, 'middle')).join('') + text(210, 496, 'GND', 'middle')
      + text(215, 282, 'Arduino Uno', 'middle', 'font-size="16" font-weight="bold"') + text(215, 302, '(Rev3)', 'middle');
    return `<rect width="${BOARD_W}" height="${BOARD_H}" fill="#fff"/>`
      + `<path d="${fine}" stroke="#eef4f2" fill="none"/><path d="${coarse}" stroke="#dbe8e4" fill="none"/>`
      + `<rect x="90" y="40" width="250" height="470" fill="#fff" stroke="#222" stroke-width="2"/>`
      + `<path d="${pins}" stroke="#666" stroke-width="2" fill="none"/>`
      + `<g fill="#087f84">${BOARD_PINS.map(p => `<circle cx="${p.x}" cy="${p.y}" r="3.5"/>`).join('')}</g>`
      + `<g font-family="Arial,Helvetica,sans-serif" font-size="12" fill="#222">${labels}</g>`;
  }
  const BOARD_URL = svgUrl(BOARD_W, BOARD_H, `0 0 ${BOARD_W} ${BOARD_H}`, boardSvgBody());

  const SYMBOLS = {
    led: { name:'LED', w:60, h:88, pins:[[0,-40],[0,40]], url: svgUrl(60, 88, '-30 -44 60 88',
      '<g fill="none" stroke="#222" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M0-40V-10M0 10V40M-11-10H11L0 10ZM-11 10H11"/>'
      + '<path d="M-14 0L-26 12M-19 9L-26 12L-23 5M-14 12L-26 24M-19 21L-26 24L-23 17"/></g>'
      + '<g fill="#087f84"><circle cy="-40" r="3.5"/><circle cy="40" r="3.5"/></g>') },
    resistor: { name:'Rezistor', w:88, h:40, pins:[[-40,0],[40,0]], url: svgUrl(88, 40, '-44 -20 88 40',
      '<path d="M-40 0H-22M22 0H40" stroke="#222" stroke-width="2"/>'
      + '<rect x="-22" y="-9" width="44" height="18" fill="#fff" stroke="#222" stroke-width="2"/>'
      + '<g fill="#087f84"><circle cx="-40" r="3.5"/><circle cx="40" r="3.5"/></g>') },
    button: { name:'Tlačítko', w:100, h:60, pins:[[-40,0],[40,0]], url: svgUrl(100, 60, '-50 -30 100 60',
      '<g fill="none" stroke="#222" stroke-width="2" stroke-linecap="round"><path d="M-40 0H-18M18 0H40"/><path d="M-18 0L14 -14"/><path d="M0 -27V-9M-10 -27H10"/></g>'
      + '<g fill="#222"><circle cx="-18" r="2.5"/><circle cx="18" r="2.5"/></g>'
      + '<g fill="#087f84"><circle cx="-40" r="3.5"/><circle cx="40" r="3.5"/></g>') },
    pot: { name:'Potenciometr', w:100, h:100, pins:[[-40,0],[40,0],[0,-40]], url: svgUrl(100, 100, '-50 -50 100 100',
      '<g fill="none" stroke="#222" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M-40 0H-30M30 0H40"/>'
      + '<rect x="-30" y="-8" width="60" height="16" fill="#fff"/><path d="M0 -40V-12M-5 -20L0 -12L5 -20"/></g>'
      + '<g fill="#087f84"><circle cx="-40" r="3.5"/><circle cx="40" r="3.5"/><circle cy="-40" r="3.5"/></g>') }
  };

  const instances = new WeakSet();
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  const snapshot = value => JSON.parse(JSON.stringify(value));
  const same = (a,b) => a.x === b.x && a.y === b.y;
  function rotatedOffset(rotation, x, y) {
    switch (rotation || 0) {
      case 90: return {x: -y, y: x};
      case 180: return {x: -x, y: -y};
      case 270: return {x: y, y: -x};
      default: return {x, y};
    }
  }
  const pinsOf = s => SYMBOLS[s.type].pins.map(([x,y]) => {
    const o = rotatedOffset(s.rotation, x, y); return {x: s.x + o.x, y: s.y + o.y};
  });
  function drawWire(ctx, wire, alpha = 1) {
    ctx.beginPath(); ctx.moveTo(wire.a.x, wire.a.y); ctx.lineTo(wire.b.x, wire.b.y);
    ctx.strokeStyle = wire.color || '#e55345'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.globalAlpha = alpha; ctx.stroke(); ctx.globalAlpha = 1;
  }

  function init(card) {
    if (instances.has(card)) return;
    const canvas = card.querySelector('.test3-draw-canvas');
    const board = card.querySelector('.test3-canvas-board');
    const layer = card.querySelector('[data-symbol-layer]');
    const tools = card.querySelector('.test3-draw-tools');
    const partsTools = card.querySelector('.test3-component-tools');
    if (!canvas || !board || !layer || !tools || !partsTools) return;
    instances.add(card);
    const locked = () => !!current()?.submitted;
    const ctx = canvas.getContext('2d');
    const hint = card.querySelector('[data-draw-status]');
    const color = tools.querySelector('[data-draw-color]');
    const ortho = tools.querySelector('[data-draw-orthogonal]');
    const scroller = card.querySelector('.test3-canvas-scroller');
    const fitToWidth = () => {
      const width = scroller?.clientWidth || 0;
      if (!width) return;
      const k = Math.min(1, width / BOARD_W);
      board.style.transformOrigin = '0 0';
      board.style.transform = k < 1 ? `scale(${k})` : '';
      scroller.style.height = Math.round(BOARD_H * k) + 2 + 'px';
    };
    if (scroller) {
      if (window.ResizeObserver) new ResizeObserver(fitToWidth).observe(scroller);
      window.addEventListener('resize', fitToWidth);
      fitToWidth();
    }
    const ans = answer(card.dataset.qid);
    const model = { symbols: ans.components || [], strokes: ans.wires || [] };
    const history = [];
    let mode = 'line', selected = null, pending = null, dragging = null, hover = null;
    const persist = () => { ans.components = model.symbols; ans.wires = model.strokes; save(); mark(); };
    const checkpoint = (value = snapshot(model)) => { history.push(value); if (history.length > 60) history.shift(); };
    const tell = s => { hint.textContent = s; };

    function rawPoint(event) {
      const r = canvas.getBoundingClientRect();
      return { x: (event.clientX - r.left) * canvas.width / r.width, y: (event.clientY - r.top) * canvas.height / r.height };
    }
    function gridPoint(event) {
      const p = rawPoint(event);
      // Nejdřív se konec vodiče přichytí k nejbližšímu vývodu, jinak k mřížce.
      let best = PIN_SNAP, hit = null;
      for (const q of [...BOARD_PINS, ...model.symbols.flatMap(pinsOf)]) {
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < best) { best = d; hit = q; }
      }
      if (hit) return {x: hit.x, y: hit.y};
      return { x: clamp(Math.round(p.x / GRID) * GRID, 0, BOARD_W), y: clamp(Math.round(p.y / GRID) * GRID, 0, BOARD_H) };
    }
    const isPin = p => BOARD_PINS.some(q => same(p, q)) || model.symbols.some(s => pinsOf(s).some(q => same(p, q)));
    // Pravoúhlý vodič se na jedno tažení zalomí; směr určí první pohyb.
    function segments(wire) {
      const {a, b} = wire;
      if (!ortho.checked || a.x === b.x || a.y === b.y) return [{a, b, color: wire.color}];
      const corner = wire.horizontalFirst ? {x: b.x, y: a.y} : {x: a.x, y: b.y};
      return [{a, b: corner, color: wire.color}, {a: corner, b, color: wire.color}];
    }
    function redraw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      model.strokes.forEach(s => drawWire(ctx, s));
      if (pending) segments(pending).forEach(s => drawWire(ctx, s, .5));
      const p = pending ? pending.b : hover;
      if (p && mode === 'line' && !locked()) {
        ctx.beginPath(); ctx.arc(p.x, p.y, isPin(p) ? 9 : 5, 0, Math.PI * 2);
        ctx.strokeStyle = '#087f84'; ctx.lineWidth = isPin(p) ? 3 : 1.5; ctx.stroke();
      }
    }
    function render() {
      layer.replaceChildren();
      for (const s of model.symbols) {
        const def = SYMBOLS[s.type]; if (!def) continue;
        const el = document.createElement('button');
        el.type = 'button'; el.className = 'test3-symbol' + (selected === s.id ? ' is-selected' : '');
        el.dataset.symbolId = s.id;
        el.style.width = def.w + 'px'; el.style.height = def.h + 'px';
        el.style.left = s.x + 'px'; el.style.top = s.y + 'px';
        el.style.setProperty('--symbol-rotation', (s.rotation || 0) + 'deg');
        el.setAttribute('aria-label', def.name + ' – přetáhněte pro posunutí');
        const img = document.createElement('img');
        img.alt = def.name; img.draggable = false; img.src = def.url;
        el.append(img);
        layer.append(el);
      }
    }
    function symbolPosition(s, x, y) {
      const {w, h} = SYMBOLS[s.type];
      const turned = (s.rotation || 0) % 180 !== 0;
      const align = (value, size, limit) => GRID * clamp(Math.round(value / GRID),
        Math.ceil(size / 2 / GRID), Math.floor((limit - size / 2) / GRID));
      return { x: align(x, turned ? h : w, BOARD_W), y: align(y, turned ? w : h, BOARD_H) };
    }
    function add(type) {
      if (locked() || !SYMBOLS[type]) return;
      checkpoint();
      // Nová součástka se položí na první volné místo vpravo od desky.
      let x, y;
      const base = { resistor: 520, led: 640, button: 520, pot: 640 }[type];
      for (let i = 0; i < 6; i++) {
        x = base + Math.floor(i / 3) * 230;
        y = 100 + (i % 3) * 140;
        if (!model.symbols.some(s => Math.abs(s.x - x) < 70 && Math.abs(s.y - y) < 70)) break;
      }
      const s = { id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2), type, rotation: 0 };
      Object.assign(s, symbolPosition(s, x, y));
      model.symbols.push(s); selected = s.id;
      persist(); render(); chooseMode('move'); tell('Součástka ' + SYMBOLS[type].name + ' vložena. Přetáhni ji na místo, potom klikni na Čára.');
    }
    const selectedSymbol = () => model.symbols.find(s => s.id === selected);
    function removeSelected() {
      if (locked()) return;
      if (!selectedSymbol()) { tell('Nejdříve klikni na součástku.'); return; }
      checkpoint(); model.symbols = model.symbols.filter(s => s.id !== selected); selected = null;
      persist(); redraw(); render(); tell('Součástka odstraněna.');
    }
    function rotate() {
      if (locked()) return;
      const s = selectedSymbol(); if (!s) { tell('Nejdříve vyber součástku.'); return; }
      checkpoint(); s.rotation = ((s.rotation || 0) + 90) % 360;
      Object.assign(s, symbolPosition(s, s.x, s.y));
      persist(); redraw(); render(); tell('Součástka otočena o 90°.');
    }
    function distance(p, s) {
      const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y;
      const t = clamp(((p.x - s.a.x) * dx + (p.y - s.a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      return Math.hypot(p.x - (s.a.x + t * dx), p.y - (s.a.y + t * dy));
    }
    function chooseMode(next) {
      if (locked()) return;
      mode = next; hover = null;
      board.classList.toggle('test3-mode-move', mode === 'move');
      tools.querySelectorAll('[data-draw-tool]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.drawTool === mode)));
      redraw();
      tell(mode === 'move' ? 'Přetáhni a otoč součástky. Potom nakresli vodiče nástrojem Čára.'
        : mode === 'erase' ? 'Guma: klikni na vodič, který chceš smazat.'
        : 'Čára: táhni od vývodu k vývodu. Kroužek ukazuje, kam se konec vodiče přichytí.');
    }
    partsTools.querySelectorAll('[data-symbol-add]').forEach(b => b.addEventListener('click', () => add(b.dataset.symbolAdd)));
    partsTools.querySelector('[data-symbol-action="rotate"]').addEventListener('click', rotate);
    partsTools.querySelector('[data-symbol-action="delete"]').addEventListener('click', removeSelected);
    tools.querySelectorAll('[data-draw-tool]').forEach(b => b.addEventListener('click', () => chooseMode(b.dataset.drawTool)));
    tools.querySelector('[data-draw-action="undo"]').addEventListener('click', () => {
      if (locked()) return;
      if (!history.length) { tell('Není co vrátit.'); return; }
      const prev = history.pop(); model.strokes = prev.strokes; model.symbols = prev.symbols;
      selected = null; persist(); redraw(); render(); tell('Poslední krok vrácen.');
    });
    tools.querySelector('[data-draw-action="clear"]').addEventListener('click', () => {
      if (locked() || (!model.symbols.length && !model.strokes.length)) return;
      if (!confirm('Vymazat všechny vodiče i součástky?')) return;
      checkpoint(); model.strokes = []; model.symbols = []; selected = null;
      persist(); redraw(); render(); tell('Plocha vymazána.');
    });
    canvas.addEventListener('pointerdown', event => {
      if (locked() || event.button !== 0 || mode === 'move') return;
      if (mode === 'erase') {
        const p = rawPoint(event);
        let index = -1, best = 12;
        model.strokes.forEach((s, i) => { const d = distance(p, s); if (d < best) { best = d; index = i; } });
        if (index >= 0) { checkpoint(); model.strokes.splice(index, 1); persist(); redraw(); }
        return;
      }
      selected = null; render();
      const start = gridPoint(event);
      pending = { a: start, b: start, color: color.value, horizontalFirst: null };
      canvas.setPointerCapture(event.pointerId);
      redraw();
    });
    canvas.addEventListener('pointermove', event => {
      if (locked() || mode !== 'line') return;
      const p = gridPoint(event);
      if (pending) {
        pending.b = p;
        if (same(p, pending.a)) pending.horizontalFirst = null;
        else if (pending.horizontalFirst === null) pending.horizontalFirst = Math.abs(p.x - pending.a.x) >= Math.abs(p.y - pending.a.y);
      } else hover = p;
      redraw();
    });
    canvas.addEventListener('pointerup', event => {
      if (locked() || !pending || mode !== 'line') return;
      pending.b = gridPoint(event);
      if (!same(pending.a, pending.b)) { checkpoint(); model.strokes.push(...segments(pending)); persist(); }
      pending = null; redraw();
    });
    canvas.addEventListener('pointercancel', () => { pending = null; redraw(); });
    canvas.addEventListener('pointerleave', () => { hover = null; redraw(); });
    layer.addEventListener('pointerdown', event => {
      if (locked() || mode !== 'move') return;
      const el = event.target.closest('.test3-symbol'); if (!el || event.button !== 0) return;
      event.preventDefault();
      const s = model.symbols.find(x => x.id === el.dataset.symbolId); if (!s) return;
      selected = s.id; render();
      const p = rawPoint(event);
      dragging = { id: s.id, pointerId: event.pointerId, dx: p.x - s.x, dy: p.y - s.y, origin: snapshot(model), moved: false };
    });
    window.addEventListener('pointermove', event => {
      if (locked() || !dragging || event.pointerId !== dragging.pointerId) return;
      const s = model.symbols.find(x => x.id === dragging.id); if (!s) return;
      const p = rawPoint(event);
      const {x, y} = symbolPosition(s, p.x - dragging.dx, p.y - dragging.dy);
      if (x !== s.x || y !== s.y) { s.x = x; s.y = y; dragging.moved = true; render(); }
    });
    const endDrag = event => {
      if (locked() || !dragging || event.pointerId !== dragging.pointerId) return;
      if (dragging.moved) { checkpoint(dragging.origin); persist(); tell('Součástka přesunuta.'); }
      dragging = null;
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    render(); chooseMode('line'); persist();
  }

  // Obrázek pro odevzdání se skládá jen z uložených dat a pevných SVG,
  // takže nezávisí na velikosti okna, přiblížení ani posunutí stránky.
  async function drawingPng(card) {
    const id = card.dataset.qid;
    const load = src => new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(Error('Nepodařilo se vytvořit obrázek schématu ' + id + '.'));
      img.src = src;
    });
    const output = document.createElement('canvas');
    output.width = BOARD_W; output.height = BOARD_H;
    const ctx = output.getContext('2d', {alpha:false});
    if (!ctx) throw Error('Prohlížeč nedokáže vytvořit obrázek schématu.');
    ctx.drawImage(await load(BOARD_URL), 0, 0, BOARD_W, BOARD_H);
    for (const s of answer(id).components || []) {
      const def = SYMBOLS[s.type]; if (!def) continue;
      const img = await load(def.url);
      ctx.save(); ctx.translate(s.x, s.y); ctx.rotate((s.rotation || 0) * Math.PI / 180);
      ctx.drawImage(img, -def.w / 2, -def.h / 2, def.w, def.h);
      ctx.restore();
    }
    for (const wire of answer(id).wires || []) drawWire(ctx, wire);
    const result = output.toDataURL('image/png');
    if (result.length > 1_500_000) throw Error('Schéma ' + id + ' je příliš velké (' + Math.ceil(result.length / 1024) + ' kB).');
    return result;
  }
  async function buildPayload(){
    if(!state)throw Error('Nejdřív vygeneruj test.');
    const drawings={};
    for(const card of document.querySelectorAll('[data-type="draw"]')){
      drawings[card.dataset.qid]=await drawingPng(card);
    }
    return {testId:'test2',examId:state.examId,name:state.name,date:state.date,questions:state.ids.map(id=>{
      const q=byId.get(id);return {id,type:q.type,prompt:q.prompt,options:q.options,code:q.code};
    }),answers:state.answers,drawings};
  }
  $('generation').addEventListener('submit',ev=>{
    ev.preventDefault();const name=$('student').value.trim(),date=$('date').value;
    if(name.length<3||name.length>100||!/^\d{4}-\d{2}-\d{2}$/.test(date)){status('Vyplň jméno a datum testu.',true);return;}
    state={created:Date.now(),examId:(crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2)),name,date,ids:pick(),answers:{},submitted:false};
    save();render();
  });
  bindAnswers();
  state=load();
  window.Test2Core={WORKER_URL,PREVIEW,TOKEN_KEY,STORAGE_KEY,byId,render,getState:current,save,mark,buildPayload,status,$};
  if(state){ $('student').value=state.name;$('date').value=state.date; }
})();
