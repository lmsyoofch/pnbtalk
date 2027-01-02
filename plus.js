let wrong=new Set(),echo=false,simClock,dayOrigin=null,searchTerm='',listeningCourse=false
S.parts||={};S.reviewDay||={};S.stars||=[];S.attempts||={};S.independent||={};S.sessions??=Object.keys(S.plays).length
expand()
const safe=x=>String(x||'').replace(/[^\p{L}\p{M} .-]/gu,'').trim().slice(0,36)
S.name=safe(S.name)
const countries=[['Malaysia','มาเลเซีย','maa-lee-sia'],['Singapore','สิงคโปร์','sǐng-khá-poo'.replace(' ','')],['Indonesia','อินโดนีเซีย','in-doo-nii-sia'],['Philippines','ฟิลิปปินส์','fí-líp-bpin'],['China','จีน','jiin'],['Japan','ญี่ปุ่น','yîi-bpùn'],['India','อินเดีย','in-dia'],['Australia','ออสเตรเลีย','ɔ́ɔt-sà-tree-lia'],['Brazil','บราซิล','braa-sin'],['United States','อเมริกา','à-mee-rí-gaa'],['United Kingdom','สหราชอาณาจักร','sà-hà-râat-aa-naa-jàk']]
function personalise(){
 let country=countries[S.place]||[safe(S.land)||'Malaysia',safe(S.landTH)||'มาเลเซีย',safe(S.landTH)||'maa-lee-sia']
 let name=safe(S.name)||'Mali',th=safe(S.thaiName)||(S.name?name:'มะลิ')
 for(let row of [...basics.flat(),...units.flatMap(x=>x[3]),...exchanges.flat()]){
 for(let i=0;i<row.length;i++)row[i]=row[i].replaceAll('เอชซี',th).replaceAll('êet-sii',name).replaceAll('HC',name).replaceAll('Malaysia',country[0]).replaceAll('มาเลเซีย',country[1]).replaceAll('maa-lee-sia',country[2])
 }
 units[1][0]='Where you’re from'
}
personalise()
function profile(){
 start(0)
 A.innerHTML=`<section class="narrow panel"><div class="flex spread"><h2>Make it yours</h2><button class=link onclick="go(0)">Close</button></div><p>Practise your own introduction. Leave the fields blank to use Mali from Malaysia as an example.</p>
 <form id=prefs><label>Nickname<input id=nickname maxlength=30 value="${S.name}" placeholder="Mali"></label>
 <label>Thai spelling for playback (optional)<input id=spelling value="${safe(S.thaiName)}" placeholder="มะลิ"></label>
 <label>Where are you from?<select id=place onchange="custom.hidden=this.value!=='other'">${countries.map(([c],i)=>`<option value="${i}" ${String(S.place??0)===String(i)?'selected':''}>${c}</option>`).join('')}<option value=other ${S.place==='other'?'selected':''}>Another country</option></select></label>
 <div id=custom ${S.place==='other'?'':'hidden'}><label>Country<input id=land value="${safe(S.land)}"></label><label>Country in Thai<input id=landTH value="${safe(S.landTH)}"></label></div>
 <label>Starting point<select id=track><option>30 Thai basics</option><option ${S.skipIntro?'selected':''}>Main course</option></select></label>
 <label>Next fanmeet (optional)<input type=date id=eventDate value="${S.eventDate||''}"></label>
 <div class=practice><h3>Sound check</h3><p id=soundInfo></p><button type=button class=soft onclick="S.reading=false;previewThai();soundStatus()">Test Thai audio</button> <button type=button class=link onclick="stopChat();S.reading=true;soundStatus()">Use reading mode</button></div>
 <button class="primary space wide">Save and learn</button></form>${voiceBox()}<p class=space>Saved only in this browser. Thai spelling helps your device pronounce your name.</p></section>`
 voiceOptions();soundStatus()
 $('prefs').onsubmit=e=>{
 e.preventDefault()
 if($('place').value==='other'&&(!safe($('land').value)||!safe($('landTH').value)))return msg('Enter both country names.')
 Object.assign(S,{name:safe($('nickname').value),thaiName:safe($('spelling').value),place:$('place').value,land:safe($('land').value),landTH:safe($('landTH').value),eventDate:$('eventDate').value,skipIntro:!!$('track').selectedIndex,configured:true})
 save();location.reload()
 }
}
function soundStatus(){if($('soundInfo'))$('soundInfo').textContent=S.reading?'Reading mode selected':preferredVoice()?'Device voice · '+preferredVoice().name:'No voice selected. Try the voice options below or choose reading mode.'}
function audioNotice(){return !preferredVoice()||S.reading?`<div class=notice>Reading mode · ${S.reading?'Sound is off.':'No Thai voice selected.'} <button class=link onclick="profile()">Sound check</button></div>`:''}
window.speechSynthesis?.addEventListener?.('voiceschanged',soundStatus)
function basicError(b){
 b.disabled=true
 const w=basics[basicIndex].slice(1,-2),v=w[wordStep-w.length],other=w.find(x=>x[2]===b.textContent)
 $('why').innerHTML=`<div class=practice>${basicIndex===0?'ค่ะ adds a polite ending to a statement. ':''}Compare these two sounds.${[v,other].map(x=>`<button class="soft space" onclick="say('${x[0]}',.7)">${x[0]} · ${x[2]}</button>`).join('')}</div>`
}
function home(){
 homeScreen()
 let k=S.currentBasic,day=S.activeDay,days=Math.round((Date.parse(S.eventDate)-Date.parse(date()))/86400000)
 let top=!S.configured?`<button class="row setup" onclick="profile()"><span class="bubble v4">${I('heart')}</span><div><b>Make PNB Talk yours</b><small>Your name, country and Thai sound check</small></div>›</button>`:''
 let resume=k!=null?`<button class=row onclick="intro(${k})">Resume · ${basics[k][0][0]} · Step ${1+(S.parts[k]||0)}</button>`:''
 let daily=day!=null?`<button class=row onclick="resumeQuiz()">Resume day ${day+1} · ${S.runningQuiz?'Question '+(S.runningQuiz.qi+1):unit(day)[0]}</button>`:''
 A.insertAdjacentHTML('afterbegin',top+(S.lastTrack==='basic'?resume+daily:daily+resume))
 A.querySelector('.hero').insertAdjacentHTML('afterend',`<button class="row setup" onclick="listQ(0)"><span class="bubble v2">${I('headphones')}</span><div><b>Fanmeet simulator</b><small>${days>=0?days+' days to go · ':''}Practise as yourself · ${Object.keys(S.independent).length}/12 recognised by ear</small></div>›</button>`)
 if(S.configured&&(!preferredVoice()||S.reading))A.insertAdjacentHTML('beforeend',audioNotice())
}
function rememberDay(i){
 if(dayOrigin===null)dayOrigin={page,month,scroll:window.scrollY}
 if(S.activeDay!==i)delete S.runningQuiz
 S.activeDay=i;S.lastTrack='day';save()
}
function leaveDay(){
 const o=dayOrigin;go(o?.page||0)
 if(o?.page===1){month=o.month;course()}
 if(o)scrollTo(0,o.scroll)
}
function resumeQuiz(){
 let r=S.runningQuiz
 if(!r)return lesson(S.activeDay)
 start(0);d=r.d;qi=r.qi;wrong=new Set(r.wrong);let list=units.flatMap(u=>u[3]);quiz=r.ids.map(i=>list[i]);question()
}
function listen(){
 if(listeningCourse||S.skipIntro||introNext()<0)return dayListen()
 let i=S.currentBasic??introNext(),b=basics[i];sequence=b.slice(-2)
 A.innerHTML=`<section class=narrow><h2>Listening room</h2>${askCard(2)}<div class=panel><small>Thai basics · ${i+1}/30</small><h2>${b[0][0]}</h2>${player()}${sequence.map(qLine).join('')}<button class="primary space" onclick="intro(${i})">Practise this lesson</button></div><button class="link space" onclick="listeningCourse=true;listen()">Explore main course audio</button></section>`
 voiceOptions()
}
function progress(){
 statsScreen()
 A.querySelector('.narrow').insertAdjacentHTML('beforeend',`<details class="panel space"><summary>Back up or transfer progress</summary><p>Save lesson completions, dates, listening days and fanmeet results. Your profile, saved phrases and unfinished steps stay on this device.</p><button class="soft space" onclick="downloadProgress()">Download progress</button><label class=space>Merge a progress file<input type=file accept=".json" onchange="mergeProgress(this.files[0])"></label></details>`)
 let totals=Object.keys(S.intro).length,ear=Object.keys(S.independent).length
 let badges=[['Maruay’s first words',totals,5],['Baby Thong',totals,30],['Fully charged',streak(),7],['Fanmeet ready',ear,10],...['Shop','Eat','Travel','PNB'].map((f,i)=>[['Merch hunter','Spicy survivor','Bangkok ready','Flirt detector'][i],units.filter((u,j)=>(f==='PNB'?skits[j]:trips[j]===f)&&S.done[j*5+4]).length,[7,9,12,16][i]])]
 A.querySelector('h2').insertAdjacentHTML('afterend',`<section class="panel space"><div class="flex spread"><h3>Fan badges</h3><button class=link onclick="profile()">My profile</button></div><p>${totals*30} XP from basics · ${count()*30} XP in plan · ${(count(0,365)-count())*30} bonus XP</p><div class=badges>${badges.map(([n,x,y])=>`<div class="${x>=y?'won':''}">${x>=y?'★':'☆'} ${n}<small>${Math.min(x,y)} / ${y}</small></div>`).join('')}</div><p>Complete basics, practise seven days in a row, recognise ten fanmeet exchanges by ear or finish the challenge days in each category.</p></section>`)
}
extras.Shop.unshift(['อันนี้เท่าไหร่คะ','an níi thâo-rài khá','How much is this?'],['เอาสองชิ้นค่ะ','ao sɔ̌ɔng chín khâ','Two, please.'])
const quick=Object.entries(extras).flatMap(([type,rows])=>rows.map(x=>[type,x])).concat(exchanges.flatMap(e=>[e[0],...e.slice(2,6)].map(x=>['Fanmeet',x])),units.flatMap((u,i)=>u[3].map(x=>[skits[i]?'PNB':trips[i]||'Fanmeet',x])))
function browse(f){
 filter=f;start(4)
 A.innerHTML=`<section class=narrow><div class="flex spread"><h2>Phrasebook</h2><button class=link onclick="searchTerm='';browse('Saved')">★ Saved</button></div><input type=search id=search aria-label="Search all phrases" placeholder="Search all phrases · exit, tired, ราคา" oninput="searchTerm=this.value;results()"><div class="choice wrap">${['Fanmeet','PNB','Shop','Eat','Travel'].map(x=>`<button class="${x===f?'active':''}" onclick="searchTerm='';browse('${x}')">${x}</button>`).join('')}</div><div id=results></div><dialog id=card></dialog></section>`
 $('search').value=searchTerm;results()
}
function results(){
 let seen=new Set(),term=searchTerm.trim().toLowerCase(),f=filter
 let rows=quick.map(([type,x],i)=>({type,x,i})).filter(({type,x,i})=>{
 if(!(term?x.join(' ').toLowerCase().includes(term):f==='Saved'?S.stars.includes(x[0]):type===f&&(i<17||f==='Fanmeet'&&i<32)))return false
 if(seen.has(x[0]))return false;seen.add(x[0]);return true})
 let scenes=units.map((u,i)=>i).filter(i=>term?units[i][0].toLowerCase().includes(term):(skits[i]?'PNB':trips[i]||'Fanmeet')===f)
 $('results').innerHTML=`${!term&&f==='Fanmeet'?'<button class="primary space" onclick="listQ(4)">Fanmeet simulator</button>':''}${!term&&f==='PNB'?'<p class=space>Fictional scenes · Play either part or practise as a fan.</p>':''}
 ${f==='Saved'&&!term?'<h3 class=space>Saved phrases</h3>':''}
 ${rows.length?`<div class="panel space">${rows.map(({x,i})=>`<div class=phrase>${qLine(x)}<div class="flex wrap space"><button class=link onclick="star(${i})" aria-pressed="${S.stars.includes(x[0])}">${S.stars.includes(x[0])?'★ Saved':'☆ Save'}</button><button class=soft onclick="showCard(${i})">Show large</button></div></div>`).join('')}</div>`:scenes.length?'':'<p class=space>No phrases here yet. Search for a word and tap Save.</p>'}
 ${scenes.length?'<h3 class=space>Practise a conversation</h3>':''}${scenes.map(i=>`<button class=row onclick="lesson(${5*i})"><div><b>${units[i][0]}</b><small>${units[i][1]}</small><small>Day ${i*5+1}${i*5>=S.limit?' · Bonus practice':''}</small></div></button>`).join('')}`
}
function star(i){let t=quick[i][1][0];S.stars=S.stars.includes(t)?S.stars.filter(x=>x!==t):[...S.stars,t];save();results()}
function showCard(i){$('card').innerHTML=qLine(quick[i][1])+'<button class="primary space" onclick="this.closest(\'dialog\').close()">Close</button>';$('card').showModal()}
go(0)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})

// Only non-personal numeric progress and dates are transferable. Merge without deleting local completions.
function downloadProgress(){
 let copy={version:2}
 for(let k of ['done','intro','plays','days','heard','independent'])copy[k]=Object.keys(S[k]||{}).filter(i=>S[k][i])
 let a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(copy)],{type:'application/json'}))
 a.download='PNB-Talk-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
async function mergeProgress(file){
 if(!file)return
 try{
 if(file.size>200000)throw Error()
 let data=JSON.parse(await file.text())
 if(data.version!==2)throw Error()
 let add=[]
 for(let [key,max] of Object.entries({intro:30,done:365,heard:12,independent:12,plays:365,days:0})){
 if(!Array.isArray(data[key]))throw Error()
 for(let n of new Set(data[key])){
 if(typeof n!=='string'||!(max?/^(0|[1-9]\d{0,2})$/.test(n)&&Number(n)<max:/^\d{4}-\d{2}-\d{2}$/.test(n)&&n<=date()&&Number.isFinite(Date.parse(n))))throw Error()
 if(!S[key]?.[n])add.push([key,n])
 }}
 if(!add.length)return msg('Your progress is already up to date.')
 let lessons=add.filter(([k])=>['done','intro'].includes(k)).length
 if(!confirm('Merge '+lessons+' new lesson completions and any extra practice history? Your existing progress stays.'))return
 for(let [k,n] of add){S[k]||={};S[k][n]=true}
 S.sessions=Math.max(S.sessions,Object.keys(S.plays).length);save();go(3);msg('Progress merged.')
 }catch{msg('Choose a valid PNB Talk progress backup.')}
}
