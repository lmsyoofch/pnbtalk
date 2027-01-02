const $=id=>document.getElementById(id),I=n=>icons[n],A=$('app'),names=['Listen & learn','Speak along','Recall the phrases','Role-play','Conversation challenge'],symbols=['headphones','mic','brain','messages-square','trophy'],short=['Listen','Speak','Recall','Chat','Test'],months=['PNB & your first fanmeet','Flirting, food & photos','Video calls & GL stories','Your Thailand trip','Banter & everyday life','Speak on the spot','Getting around Thailand','Shopping & eating out','Fanmeet day','Banter & listening between the lines','When plans change','Your year in Thai'],nav=['Learn','Course','Listening','Progress','Phrasebook'],ns=['book-open','map','headphones','chart-no-axes-column','library']
let stopwatch;let S={done:{},days:{},limit:365,plays:{}},timer,page=0,d=0,month=0,quiz,qi,slow=false
try{Object.assign(S,JSON.parse(localStorage.sabaiHC))}catch{}
if(!S.yearPlan){S.limit=365;S.yearPlan=true}
S.ratings ||= {}
const save=()=>{try{localStorage.sabaiHC=JSON.stringify(S)}catch{msg('Storage unavailable. Progress only lasts this session.')}},msg=t=>{clearTimeout(timer);$('note').textContent=t;$('note').hidden=false;timer=setTimeout(()=>$('note').hidden=true,4500)},range=n=>Array.from({length:n},(_,i)=>i),date=(i=0)=>new Date(Date.now()+i*86400000).toLocaleDateString('sv-SE',{timeZone:'Asia/Kuala_Lumpur'}),count=(a=0,b=S.limit)=>range(b-a).filter(i=>S.done[i+a]).length,xp=()=>(Object.keys(S.done).length+Object.keys(S.intro).length)*30,unit=i=>units[Math.floor(i/5)],next=()=>range(S.limit).find(i=>!S.done[i])??S.limit-1
function streak(){let i=S.days[date()]?0:1,n=0;while(S.days[date(-i++)])n++;return n}
function start(n){clearInterval(simClock);clearInterval(stopwatch);stopChat();document.querySelector('audio')?.pause();page=n;$('note').hidden=true;scrollTo(0,0);$('topbar').innerHTML=`<button class=brand onclick="go(0)"><i>${I('heart')}</i>PNB<span>Talk</span></button><nav>${nav.map((x,i)=>`<button class="${i==n?'active':''}" onclick="go(${i})">${I(ns[i])}${x}</button>`).join('')}</nav><div class=stats><button class=flex onclick="go(3)" aria-label="Daily streak">${I('flame')}${streak()}</button><button class="flex xp" onclick="go(3)">${I('zap')}${xp()} XP</button><button class=avatar aria-label="My profile and voice" onclick="profile()">${(S.name||"Me").slice(0,2).toUpperCase()}</button></div>`}
function go(n){dayOrigin=null;if(n!==2)listeningCourse=false;if(n===4)return browse(filter);start(n);d=next();if(n===2)d=Math.min(S.listenDay??d,S.limit-1);month=Math.min(11,Math.floor(d/30));[home,course,listen,progress][n]()}
function week(){let t=new Date(date()+'T00:00Z').getUTCDay();return '<div class=week>'+[...'MTWTFSS'].map((v,i)=>{let o=i-(t+6)%7;return `<span>${v}<i class="${o===0?'today':''} ${S.days[date(o)]?'done':''}">${S.days[date(o)]?I('check'):date(o).slice(-2)}</i></span>`}).join('')+'</div>'}
function homeScreen(){let nx=introNext();if(nx>=0&&!S.skipIntro){let b=basics[nx];A.innerHTML=`<section class=hero><div><div class=tag>Thai basics · ${nx+1} of 30</div><h1>${b[0][0]}</h1><p>${b[0][1]}</p><div class=flex><button class=primary onclick="intro(${nx})">${I('play')} Start lesson</button><span class=meta>5 min</span></div></div></section><div class="flex spread space"><h2>Start with the basics</h2><button class=link onclick="introList()">View all 30</button></div>${basics.slice(nx,nx+3).map(([t],j)=>`<button class="row ${j?'':'current'}" onclick="intro(${nx+j})"><span class="bubble v${j}">${nx+j+1}</span><div><b>${t[0]}</b><small>${t[1]}</small></div></button>`).join('')}<button class="link space" onclick="switchCourse(true)">Skip to the main course</button>`;return}let u=unit(d),base=d-d%5,all=count()==S.limit;A.innerHTML=`<section class=hero><div><div class=tag>${all?'Course complete':'Day '+(d+1)+' of '+S.limit+' &nbsp; • &nbsp; '+(skits[base/5]?'Bint × Puinoon':trips[base/5]?'Thailand IRL':'Fan talk')}</div><h1>${all?'Well done!':u[0]}</h1><p>${all?'Revisit your favourite conversations.':u[1]}</p><div class=flex><button class=primary onclick="lesson(${d})">${I('play')}${all?'Review':S.done[d]?'Replay':'Start lesson'}</button><span class=meta>${I('clock')}10–15 min</span></div></div></section>
${introCard()}${askCard(0)}<div class=shortcuts><button onclick="browse('PNB')">${I('heart')} PNB banter</button><button onclick="browse('Shop')">${I('bookmark')} Shop</button><button onclick="browse('Eat')">${I('star')} Eat</button><button onclick="browse('Travel')">${I('map')} Travel</button></div><div class=columns><div><div class="flex spread heading"><h2>Your learning path</h2><button class=link onclick="go(1)">View course</button></div>${names.map((x,i)=>`<button class="row ${base+i===d?'current':''}" onclick="lesson(${base+i})"><span class="bubble v${i}">${I(symbols[i])}</span><div><b>${x}</b><small>Day ${base+i+1} &nbsp;·&nbsp; ${S.done[base+i]?'Completed':base+i===d?'Up next':'+30 XP'}</small></div>${I(S.done[base+i]?'circle-check':base+i===d?'play':'circle')}</button>`).join('')}</div>
<div><h2 class="flex heading">Daily goal</h2><section class=panel><div class=flex style="gap:20px"><div class=ring style="--p:${S.days[date()]?100:0}%"><b>${S.days[date()]?1:0}/1<small>lesson</small></b></div><div><h3>${S.days[date()]?'Goal reached!':'One lesson a day'}</h3><p>${S.days[date()]?'Come back tomorrow to keep your streak.':'Finish a lesson to '+(streak()?'keep':'start')+' your streak.'}</p></div></div>${week()}</section><section class="panel space"><div class=flex><span class="bubble v1">${I('headphones')}</span><h3>Listening room</h3></div><p>Practise the Thai dialogue with your preferred voice.</p><button class="soft wide space" onclick="go(2)">Open listening practice</button></section></div></div>`}
function course(){A.innerHTML=`<div class=narrow><div class="flex spread wrap"><h2>Your course</h2><button class=link onclick="introList()">Thai basics</button><div class=choice>${[90,180,365].map(v=>`<button class="${S.limit==v?'active':''}" onclick="S.limit=${v};save();go(1)">${v===365?'1 year':v/30+' months'}</button>`).join('')}</div></div><p class=space>${count()} of ${S.limit} days complete · ${S.limit===365?'73 conversations · 5 days each':'Switch plans any time. Your progress stays saved.'}</p><div class=bar><div style="width:${count()*100/S.limit}%"></div></div><div class="monthlist">${range(Math.floor(S.limit/30)).map(i=>`<button class="soft ${month===i?'selected':''}" onclick="month=${i};course()">Month ${i+1}</button>`).join('')}</div><h2 class=space>${months[month]}</h2>${range(month===11?7:6).map(i=>{let b=month*30+5*i,u=unit(b);return `<section class="panel space"><small>Days ${b+1}–${b+5}</small><h3>${u[0]}</h3><p>${u[1]}</p><div class=days>${range(5).map(j=>`<button class="${S.done[b+j]?'done':next()==b+j?'selected':''}" onclick="lesson(${b+j})">${b+j+1}<small>${short[j]}</small></button>`).join('')}</div></section>`}).join('')}</div>`}
function dayListen(){S.listenDay=d;save();stopChat();sequence=unit(d)[3];A.innerHTML=`<div class=narrow><h2>Listening room</h2>${askCard(2,d)}<p class=space>${unit(d)[0]}</p>${player()}${sequence.map((x,j)=>line(x,j)).join('')}<div class="flex spread space"><button class=soft ${!d?'disabled':''} onclick="d--;listen()">Previous</button><label>Day <select onchange="d=+this.value;listen()">${range(S.limit).map(v=>`<option value=${v} ${v==d?'selected':''}>${v+1}${S.plays[v]?' ✓':''}</option>`).join('')}</select></label><button class=soft ${d==S.limit-1?'disabled':''} onclick="d++;listen()">Next</button></div><button class="primary space wide" onclick="lesson(d)">Practise day ${d+1}</button></div>`;voiceOptions()}
function statsScreen(){A.innerHTML=`<div class=narrow><h2>Your progress</h2>${introCard()}<section class="panel space"><div class="flex spread wrap"><h3>${xp()} XP</h3><b>Level ${1+Math.floor(xp()/150)}</b><b>${streak()} day streak</b></div><div class=bar><div style="width:${xp()%150/1.5}%"></div></div><p>${150-xp()%150} XP to the next level · ${S.sessions??Object.keys(S.plays).length} listening sessions finished</p>${week()}</section>${askCard(3)}${reviewList()}<h2 class=space>Milestones</h2>${[1,5,30,60,90,180,270,365].map((v,i)=>`<div class=row><div class="bubble v${i%5}">${I('medal')}</div><div><b>${['First fan chat','First conversation','30 days of Thai','Storyteller','PNB regular','Six-month explorer','Fanmeet storyteller','A year in Thai'][i]}</b><small>${Math.min(v,Object.keys(S.done).length)} / ${v} lessons</small></div>${I(Object.keys(S.done).length>=v?'circle-check':'circle')}</div>`).join('')}<p class=space>Progress is saved in this browser on this device. Each new lesson earns 30 XP. A fanmeet drill also counts towards today’s goal. Replays count towards your daily goal.</p></div>`}
function thaiVoices(){return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^th(-|_|$)/i.test(v.lang)&&!/(\bmale\b|niwat|pattara|เสียงชาย)/i.test(v.name))}
function femaleVoice(v){return /kanya|narisa|premwadee|achara|female|เสียงหญิง|กันยา|นริศา|เปรมวดี/i.test(v.name)}
function preferredVoice(){const voices=thaiVoices();return voices.find(v=>v.voiceURI===S.thaiChoice)||voices.find(femaleVoice)}
function voiceBox(){return `${audioNotice()}<details class=space><summary>Synthetic Thai voice · Female preferred</summary><p>The app looks for a female Thai voice. If your device does not label its voices, preview one and select it for practice.</p><label>Thai voice <select id=thaiSelect style="max-width:100%" onchange="chooseThai(this)"></select></label><button class="soft space" onclick="previewThai()">Preview voice</button><p id=thaiStatus role=status></p></details>`}
function voiceOptions(){let el=$('thaiSelect');if(!el)return;let vs=thaiVoices(),v=preferredVoice();el.replaceChildren(new Option('Automatic · Female',''),...vs.map(o=>new Option(o.name,o.voiceURI)));el.value=vs.some(o=>o.voiceURI===S.thaiChoice)?S.thaiChoice:'';$('thaiStatus').textContent=v?'Selected: '+v.name:vs.length?'Select a Thai voice to hear a sample.':'No suitable Thai voice found. Enable a female Thai voice on your device.'}
function chooseThai(el){S.reading=false;S.thaiChoice=el.value;save();voiceOptions();previewThai()}
function previewThai(){S.reading=false;say('สวัสดีค่ะ วันนี้เหนื่อยไหมคะ',1)}
let speechRun=0,playing=false,sequence=[]
function stopChat(){echo=false;speechRun++;playing=false;window.speechSynthesis?.cancel();let b=$('playChat');if(b){b.textContent='Play conversation';b.onclick=()=>playChat()};document.querySelectorAll('[data-turn]').forEach(x=>x.style.outline='')}
function say(t,speed,fallback,after,token){if(token==null)stopChat();let id=speechRun,s=window.speechSynthesis,v=preferredVoice()
function fail(){if(id!==speechRun)return;stopChat();if(fallback)fallback();else msg('Select a Thai voice in the voice settings or enable one on your device.')}
if(S.reading&&!fallback){stopChat();msg('Reading mode · Open your profile to switch sound on.');return}
if(!s||!v||S.reading)return fail();let a=new SpeechSynthesisUtterance(t);a.voice=v;a.lang='th-TH';a.rate=speed??(slow?.72:1);a.onend=()=>{if(id===speechRun&&after)after()};a.onerror=fail;s.speak(a)}
function playChat(skip=false){if(playing)return stopChat();stopChat();echo=skip;let id=speechRun,i=0;playing=true
function read(){if(id!==speechRun)return;let b=$('playChat');if(!b)return stopChat()
if(i===sequence.length){if(sequence.length===4)S.plays[d]=true;S.sessions=(S.sessions||0)+1;save();stopChat();return}
if(echo && (skits[Math.floor(d/5)]?i%2===role:speaker(Math.floor(d/5),i)==='HC')){i++;b.textContent='Your turn · Continue';b.onclick=()=>{b.onclick=()=>playChat();read()};return}
b.textContent='Stop · '+(i+1)+'/'+sequence.length
document.querySelectorAll('[data-turn]').forEach(x=>x.style.outline=+x.dataset.turn===i?'3px solid #ae2054':'')
say(sequence[i++][0],undefined,null,()=>setTimeout(read,500),id)}
read()}
function player(){return `<div class="flex wrap space"><button id=playChat class=soft onclick="playChat()">${I('volume-2')} Play conversation</button><button class=link onclick="slow=!slow;this.textContent=slow?'0.72× · Slow':'1× · Normal'">${slow?'0.72× · Slow':'1× · Normal'}</button></div>${voiceBox()}`}
window.speechSynthesis?.addEventListener?.('voiceschanged',voiceOptions)
window.speechSynthesis?.getVoices()
function line(v,i,idx=Math.floor(d/5)){return `<div data-turn="${idx===Math.floor(d/5)?i:-1}" class="chat ${(skits[idx]?i%2===role:speaker(idx,i)==='HC')?'mine':''}"><div class="flex spread"><b class=green>${speaker(idx,i)==='HC'?'You':speaker(idx,i)}</b><button class=round aria-label="Hear Thai" onclick="say('${v[0]}')">${I('volume-2')}</button></div><div class=thai lang=th>${v[0]}</div><p>${v[1]}</p><b>${v[2]}</b></div>`}
function lesson(i){rememberDay(i);start(0);d=i;sequence=unit(d)[3];let [title,goal,tip,lines]=unit(d),k=d%5,idx=Math.floor(d/5),duo=skits[idx];let prompt=['Listen to the conversation. Tap any line’s speaker to hear it again.','Play each line slowly, echo it three times and try again at normal speed.','Look at each English cue and say the Thai aloud before revealing it.','Take your part. Respond aloud to your partner before checking each model reply.','Act out both parts from memory. Add a follow-up question and a reply of your own.'][k]
A.innerHTML=`<div class=narrow><div class="flex spread"><span class=tag>Day ${d+1} · ${names[k]}</span><button class=round aria-label="Close lesson" onclick="leaveDay()">${I('x')}</button></div><h1>${title}</h1><p>${goal}</p>${duo?`<div class="space"><small>Fictional PNB dialogue · Choose your role</small><div class="choice">${duo.map((x,j)=>`<button class="${role===j?'active':''}" onclick="chooseRole(${j})">${x}</button>`).join('')}</div><button class="link space" onclick="openQ(8,1)">Be yourself · Fanmeet simulator</button></div>`:''}<div class="panel space"><h3>${names[k]}</h3><p>${duo?prompt.replace('your',duo[role]+'’s'):prompt}</p>${player()}<button class="link space" onclick="playChat(true)">Play partner’s lines only</button>${lines.map((v,j)=>k===2||k===4||k===3&&(duo?j%2===role:speaker(idx,j)==='HC')?`<details><summary class=answer>${k===4?'Reveal line '+(j+1):v[2]}</summary>${line(v,j)}</details>`:line(v,j)).join('')}<p><b>Tone tip</b> · ${tip}</p><small>a mid · à low · â falling · á high · ǎ rising</small>${d>=5?`<details><summary>Recall a previous phrase</summary><p>${unit(d-5)[3][k%4][2]}</p><details><summary>Check your reply</summary>${line(unit(d-5)[3][k%4],k%4,idx-1)}</details></details>`:''}${k>=3?freeTalk(idx):''}<button class="primary wide space" onclick="begin()">Take the challenge</button></div>${askCard(1,d)}</div>`;voiceOptions()}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function begin(){if(S.runningQuiz?.d===d)return resumeQuiz();start(0);wrong=new Set();qi=0;quiz=shuffle(unit(d)[3]);for(let gap of [5,15,30,90]){if(d<gap||!S.done[d-gap])continue;let v=unit(d-gap)[3][(d+gap)%4];if(!quiz.some(x=>x[0]===v[0]||x[2]===v[2]))quiz.push(v)}question()}
function question(){S.runningQuiz={d,qi,wrong:[...wrong],ids:quiz.map(x=>units.flatMap(u=>u[3]).indexOf(x))};save();let v=quiz[qi],r=(qi+d)%2,choices=shuffle([v,...shuffle(quiz.filter(x=>x!==v)).slice(0,2)]);A.innerHTML=`<div class=narrow><div class="flex spread"><h2>Day ${d+1} challenge</h2><button class=soft onclick="lesson(d)">Review</button></div><div class=bar><div style="width:${qi*100/quiz.length}%"></div></div><section class=panel><small>Question ${qi+1} of ${quiz.length}</small><p>${r?'Say it aloud, then choose the Thai.':'Choose the meaning.'}</p><h2 class=space>${v[r?2:0]}</h2>${r?'':`<button class="soft space" onclick="say('${v[0]}')">${I('volume-2')} Device voice</button>`}${choices.map(x=>`<button class=answer onclick="answer(this,${x===v})">${x[r?0:2]}</button>`).join('')}<div id=feedback role=status></div></section></div>`}
function answer(b,ok){if(!ok){wrong.add(qi);S.runningQuiz.wrong=[...wrong];save();b.disabled=true;$('feedback').innerHTML='<p class=bad>Try again. Say the whole phrase first.</p>';return}document.querySelectorAll('.answer').forEach(x=>x.disabled=true);b.classList.add('selected');$('feedback').innerHTML=`<p class=green>Correct! ${quiz[qi][1]}</p><button class="primary wide space" onclick="++qi===quiz.length?finish():question()">${qi+1==quiz.length?'Finish lesson':'Next question'}</button>`}
function finish(){delete S.activeDay;delete S.runningQuiz;let repeat=S.done[d];S.done[d]=1;S.days[date()]=1;save();start(0);A.innerHTML=`<div class="panel narrow"><div class="bubble v2">${I('trophy')}</div><h1>Day ${d+1} complete!</h1><p>${repeat?'Daily goal reached.':'+30 XP earned!'} ${d>=S.limit?'Bonus practice outside your plan.':''} ${count()} of ${S.limit} course days complete.</p><p>${quiz.length-wrong.size}/${quiz.length} correct on the first try.</p>${[...wrong].map(n=>qLine(quiz[n])).join('')}<p></p><button class="primary space wide" onclick="go(0)">Back to Learn</button><button class="soft space wide" onclick="go(1)">View course</button></div>`}
function ratingBox(i){return ['Needed help','Answered freely'].map((label,n)=>`<button class="soft ${S.ratings[i]===n?'selected':''}" aria-pressed="${S.ratings[i]===n}" onclick="S.ratings[${i}]=${n};S.reviewDay[${i}]=d;save();$('ratings').innerHTML=ratingBox(${i});$('rated').textContent='${n?'Marked as answered freely.':'Saved for review under Progress.'}'">${label}</button>`).join('')}
function freeTalk(i){let duration=i===72?180:i<18?30:i<36?60:i<60?90:120;return `<section class=practice><h3>${i===72?'Your final conversation':'Off script'}</h3><p>${twists[i]||'Change one detail in the conversation. Ask a follow-up question, then respond as the other speaker without looking.'}</p><button id=watch class=soft onclick="speakClock(${duration})">Start ${duration} s timer</button><p>How did you do? Self-check only. No recording.</p><div class="flex wrap" id=ratings>${ratingBox(i)}</div><small id=rated role=status></small></section>`}
function speakClock(t){let b=$('watch');if(b.dataset.running){clearInterval(stopwatch);b.removeAttribute('data-running');b.textContent='Restart '+t+' s timer';return}b.dataset.running=1;let end=Date.now()+1000*t;b.textContent=t+' s · Stop';stopwatch=setInterval(()=>{let left=Math.ceil((end-Date.now())/1000);b.textContent=left+' s · Stop';if(left<=0){clearInterval(stopwatch);b.removeAttribute('data-running');b.textContent='Time’s up · Try again'}},250)}
function reviewList(){let a=Object.keys(S.ratings).filter(i=>S.ratings[i]===0);return `<h2 class=space>Speaking review</h2><p>${Object.values(S.ratings).filter(x=>x===1).length} conversations marked as answered freely.</p>${a.length?a.map(i=>`<button class=row onclick="lesson(${S.reviewDay[i]??5*i+4})">${I('mic')} ${units[i][0]} · Day ${(S.reviewDay[i]??5*i+4)+1}</button>`).join(''):'<p>Choose “Needed help” in a role-play or conversation challenge to save it here.</p>'}`}


const basics=`Hello in Thai|Say hello politely.|Keep the first two syllables short. Hold dii a little longer and let khâ fall.
สวัสดี|sà-wàt-dii|Hello
ค่ะ|khâ|Polite ending for a statement
สวัสดีค่ะ|sà-wàt-dii khâ|Hello (polite)
สวัสดีค่ะ|sà-wàt-dii khâ|Hello!
สวัสดีค่ะ|sà-wàt-dii khâ|Hello!

Saying thanks|Thank someone for a gift.|มาก comes after the expression it strengthens. Add ค่ะ at the end.
ขอบคุณ|khɔ̀ɔp-khun|Thank you
มาก|mâak|Very much
ขอบคุณมากค่ะ|khɔ̀ɔp-khun mâak khâ|Thank you very much
นี่ค่ะ|nîi khâ|Here you are.
ขอบคุณมากค่ะ|khɔ̀ɔp-khun mâak khâ|Thank you very much.

Two endings|Hear the difference between คะ and ค่ะ.|When you check something with a question, use high khá. In your answer use falling khâ.
ใช่|châi|That’s right
ไหมคะ|mǎi khá|Question ending (polite)
ใช่ไหมคะ|châi mǎi khá|Is that right?
ใช่ไหมคะ|châi mǎi khá|Is that right?
ใช่ค่ะ|châi khâ|Yes, that’s right.

Saying no|Tell someone they have the wrong name.|Put ไม่ before ใช่. Listen for falling mâi at the start and rising mǎi at the end of a question.
ไม่|mâi|Not
ใช่|châi|Correct
ไม่ใช่ค่ะ|mâi châi khâ|No, that’s not right
คุณเมย์ใช่ไหมคะ|khun mee châi mǎi khá|You’re May, right?
ไม่ใช่ค่ะ|mâi châi khâ|No, I’m not.

Your name|Introduce yourself as HC.|ชื่อ can start your answer. You can leave out the word for I when it’s clear you’re talking about yourself.
ชื่อ|chʉ̂ʉ|Name or be called
อะไร|à-rai|What
ชื่ออะไรคะ|chʉ̂ʉ à-rai khá|What’s your name?
ชื่ออะไรคะ|chʉ̂ʉ à-rai khá|What’s your name?
ชื่อเอชซีค่ะ|chʉ̂ʉ êet-sii khâ|I’m HC.

Where you’re from|Say you’re from Malaysia.|Replace ไหน with the name of your country. Change the ending from คะ to ค่ะ.
มา|maa|Come
จาก|jàak|From
มาจากไหนคะ|maa jàak nǎi khá|Where are you from?
มาจากไหนคะ|maa jàak nǎi khá|Where are you from?
มาจากมาเลเซียค่ะ|maa jàak maa-lee-sia khâ|I’m from Malaysia.

Are you tired?|Recognise the question you heard at the fanmeet.|Listen for เหนื่อย. วันนี้ means today. ไหม turns เหนื่อย into a yes or no question. Reply with เหนื่อยค่ะ for yes or ไม่เหนื่อยค่ะ for no.
วันนี้|wan-níi|Today
เหนื่อย|nʉ̀ai|Tired
วันนี้เหนื่อยไหม|wan-níi nʉ̀ai mǎi|Are you tired today?
วันนี้เหนื่อยไหม|wan-níi nʉ̀ai mǎi|Are you tired today?
นิดหน่อยค่ะ|nít nɔ̀i khâ|A little.

Slow down|Ask for a slower repeat.|Say ช้า twice when you see ช้า ๆ. Add อีกที to ask for one more time.
พูด|phûut|Speak
ช้า ๆ|cháa cháa|Slowly
พูดช้า ๆ ได้ไหมคะ|phûut cháa cháa dâi mǎi khá|Could you speak slowly?
เข้าใจไหมคะ|khâo-jai mǎi khá|Do you understand?
พูดช้า ๆ อีกทีได้ไหมคะ|phûut cháa cháa ìik thii dâi mǎi khá|Could you say it again slowly?

Have you eaten?|Give a short answer about a meal.|Thai speakers often shorten หรือยัง to ยัง. To say you haven’t eaten yet, say ยังค่ะ.
กินข้าว|gin khâao|Eat a meal
หรือยัง|rʉ̌ʉ yang|Yet?
กินข้าวหรือยังคะ|gin khâao rʉ̌ʉ yang khá|Have you eaten yet?
กินข้าวยัง|gin khâao yang|Eaten yet?
กินแล้วค่ะ|gin lɛ́ɛo khâ|I’ve eaten.

One to five|Recognise small numbers when buying merch.|Count aloud from one to five. To order two items, put สอง before the counting word ชิ้น.
หนึ่ง|nʉ̀ng|One
สอง|sɔ̌ɔng|Two
สาม|sǎam|Three
สี่|sìi|Four
ห้า|hâa|Five
กี่ชิ้นคะ|gìi chín khá|How many items?
สองชิ้นค่ะ|sɔ̌ɔng chín khâ|Two, please.

How much?|Ask the price before buying.|Point to the item as you say อันนี้. In the reply, ห้า plus สิบ gives fifty.
อันนี้|an níi|This one
เท่าไหร่|thâo-rài|How much?
อันนี้เท่าไหร่คะ|an níi thâo-rài khá|How much is this?
อันนี้เท่าไหร่คะ|an níi thâo-rài khá|How much is this?
ห้าสิบบาทค่ะ|hâa sìp bàat khâ|Fifty baht.

At a food stall|Ask for just a little spice.|Repeat เผ็ด in the answer. Add นิดหน่อย for a little or say ไม่เผ็ด for no spice.
เผ็ด|phèt|Spicy
นิดหน่อย|nít nɔ̀i|A little
เผ็ดนิดหน่อยค่ะ|phèt nít nɔ̀i khâ|A little spicy, please
เอาเผ็ดไหมคะ|ao phèt mǎi khá|Would you like it spicy?
เผ็ดนิดหน่อยค่ะ|phèt nít nɔ̀i khâ|Just a little, please.

Finding your way|Ask where something is.|Put the place first. Swap ห้องน้ำ for ทางออก (exit) to ask for the way out.
ห้องน้ำ|hɔ̂ng náam|Toilet
อยู่ไหน|yùu nǎi|Where is it?
ห้องน้ำอยู่ไหนคะ|hɔ̂ng náam yùu nǎi khá|Where’s the toilet?
ห้องน้ำอยู่ไหนคะ|hɔ̂ng náam yùu nǎi khá|Where’s the toilet?
ทางขวาค่ะ|thaang khwǎa khâ|On the right.

Did you miss me?|Recognise the opening question in Day 1.|คิดถึง is one expression. Add กัน when talking about each other. The shorter form คิดถึงมั้ย is common in casual conversation.
คิดถึง|khít-thʉ̌ng|Miss someone
กัน|gan|Each other
คิดถึงกันไหมคะ|khít-thʉ̌ng gan mǎi khá|Did you miss me?
คิดถึงกันไหมคะ|khít-thʉ̌ng gan mǎi khá|Did you miss me?
คิดถึงมากค่ะ|khít-thʉ̌ng mâak khâ|I missed you a lot.`.split('\n\n').map(b=>b.split('\n').map(row=>row.split('|')))
S.intro ||= {}
function introNext(){return basics.findIndex((_,i)=>!S.intro[i])}
function introCard(){return `<button class=row onclick="introList()"><span class=bubble>${I('book-open')}</span><div><b>Thai basics</b><small>${Object.keys(S.intro).length} of 30 complete · Words to sentences</small></div></button>`}
function introList(){start(0);A.innerHTML=`<div class=narrow><div class="flex spread"><h2>Thai basics</h2><button class=link onclick="switchCourse(true)">Main course</button></div><p class=space><button class=link onclick="switchCourse(false)">Make basics my starting point</button><br>Learn a few words, check what they mean and try a short exchange. Take these at your own pace.</p>${basics.map((b,i)=>`<button class="row ${i===introNext()?'current':''}" onclick="intro(${i})"><span class="bubble v${i%5}">${i+1}</span><div><b>${b[0][0]}</b><small>${b[0][1]}</small></div>${I(S.intro[i]?'circle-check':'play')}</button>`).join('')}</div>`}
function switchCourse(skip){S.skipIntro=skip;save();go(0)}
let basicIndex=0,wordStep=0
function intro(i,step=S.parts[i]||0){S.parts[i]=step;S.currentBasic=i;S.lastTrack="basic";save();
start(0);sequence=basics[i].slice(-2);basicIndex=i;wordStep=step
let b=basics[i],w=b.slice(1,-2),v=w[step],n=w.length,body=''
if(v)body=`<small>Part ${step+1} of ${n}</small><div class=thai lang=th style="font-size:clamp(26px,6vw,38px)">${v[0]}</div><h3>${v[1]}</h3><p>${v[2]}</p><div class="flex space wrap"><button class=soft onclick="say('${v[0]}',.65)">${I('volume-2')} Slow</button><button class=soft onclick="say('${v[0]}',1)">Normal speed</button></div><details><summary>Tone guide</summary><p>a mid · à low · â falling · á high · ǎ rising. Double vowels are held longer.</p></details>${step===n-1?`<div class=practice>${b[0][2]}</div>`:''}<button class="primary wide space" onclick="intro(${i},${step+1})">${step===n-1?'Check my understanding':'Next part'}</button>`
else if(step<n*2){let j=step-n;body=`<b>What does this mean?</b><div id=why role=status></div><div class=thai lang=th>${w[j][0]}</div><button class=soft onclick="say('${w[j][0]}',1)">${I('volume-2')} Listen</button>${shuffle(range(n)).map(k=>`<button class=answer onclick="${k===j?'intro('+i+','+(step+1)+')':"basicError(this)"}">${w[k][2]}</button>`).join('')}`}
else body=`<h3>Now put it together</h3><p>Listen once, then repeat both lines aloud.</p>${player()}${b.slice(-2).map((v,j)=>`<div class="chat ${j?'mine':''}" data-turn="${j}">${qLine(v)}</div>`).join('')}<button class="primary space wide" onclick="finishIntro()">Finish lesson</button>`
A.innerHTML=`<div class=narrow><div class="flex spread"><b class=tag>Thai basics · ${i+1}/30</b><button class=link onclick="introList()">All basics</button></div><h1>${b[0][0]}</h1><p>${b[0][1]}</p><div class=bar><div style="width:${100*(step+1)/(n*2+1)}%"></div></div><section class=panel>${body}${step<2*n?voiceBox():''}</section>${step?`<button class="link space" onclick="intro(${i},${step-1})">Back</button>`:''}</div>`;voiceOptions()}
function finishIntro(){delete S.parts[basicIndex];delete S.currentBasic;let i=basicIndex,again=S.intro[i];S.intro[i]=true;S.days[date()]=1;save();start(0);let nx=introNext();A.innerHTML=`<div class="panel narrow"><h2>${basics[i][0][0]} ✓</h2><p>${again?'Review complete.':'+30 XP'} · ${Object.keys(S.intro).length}/30 basics complete</p><button class="primary space wide" onclick="${nx<0?'switchCourse(true)':'intro('+nx+')'}">${nx<0?'Continue to the main course':'Next · '+basics[nx][0][0]}</button><button class="link space wide" onclick="go(0)">Back to Learn</button></div>`}

