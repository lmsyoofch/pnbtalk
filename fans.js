const skits={}
function scene(i,a,data){
let [head,...rows]=data.split('\n'),[title,goal,tip]=head.split('|')
skits[i]=[a,a==='Bint'?'Puinoon':'Bint']
units[i]=[title,goal,tip,rows.map(x=>x.split('|'))]}
scene(0,'Puinoon',`Miss me yet?|Catch Puinoon’s tease and try Bint’s cheeky comeback.|คิดถึง means to miss someone. Draw out the rising thʉ̌ng and keep the question particle mǎi light.
คิดถึงกันไหมคะ|khít-thʉ̌ng gan mǎi khá|Did you miss me?
เพิ่งเจอกันเมื่อวานเองนะ|phə̂ng jəə gan mʉ̂a-waan eeng ná|We only saw each other yesterday!
แล้วคิดถึงไหมล่ะ|lɛ́ɛo khít-thʉ̌ng mǎi lâ|So… did you?
คิดถึงตั้งแต่แยกกันแล้วค่ะ|khít-thʉ̌ng tâng-tɛ̀ɛ yɛ̂ɛk gan lɛ́ɛo khâ|I’ve missed you since we said goodbye.`)
scene(2,'Bint',`Say it again|Work out why Bint wants to hear that compliment twice.|อีกที means one more time. The vowel in thii is long and level.
เมื่อกี้พูดว่าอะไรนะคะ|mʉ̂a-gîi phûut wâa à-rai ná khá|What did you just say?
บอกว่าวันนี้สวยมากค่ะ|bɔ̀ɔk wâa wan-níi sǔai mâak khâ|I said you look beautiful today.
ขออีกทีได้ไหมคะ|khɔ̌ɔ ìik thii dâi mǎi khá|Can you say it again?
ได้ยินแล้วใช่ไหม แกล้งกันนี่นา|dâi yin lɛ́ɛo châi mǎi, glɛ̂ɛng gan nîi naa|You heard me, didn’t you? You’re teasing me!`)
scene(6,'Puinoon',`Eyes on the stage|Turn a compliment about a song into a cheeky reply.|ฟัง means listen. มอง means look. Both carry a level tone.
เมื่อกี้ฟังเพลงอยู่ไหม|mʉ̂a-gîi fang phleeng yùu mǎi|Were you listening to the song?
ฟังอยู่ค่ะ|fang yùu khâ|Of course I was.
แล้วทำไมมองหน้าเราตลอดเลย|lɛ́ɛo tham-mai mɔɔng nâa rao tà-lɔ̀ɔt ləəi|Then why were you looking at me the whole time?
ก็คนร้องน่ารักกว่านี่คะ|gɔ̂ khon rɔ́ɔng nâa-rák gwàa nîi khá|Well, the singer was even cuter!`)
scene(8,'Bint',`Closer, please|Practise photo booth banter and spot a double meaning.|ใกล้ glâi means near. ไกล glai means far. Listen for the falling tone.
ขยับเข้ามาอีกนิดได้ไหม|khà-yàp khâo maa ìik nít dâi mǎi|Could you move a little closer?
ใกล้พอหรือยังคะ|glâi phɔɔ rʉ̌ʉ yang khá|Close enough yet?
อีกนิดนึงค่ะ|ìik nít nʉng khâ|Just a little more.
จะถ่ายรูปหรือจะกอดกันคะ|jà thàai rûup rʉ̌ʉ jà gɔ̀ɔt gan khá|Are we taking a photo or having a cuddle?`)
scene(12,'Puinoon',`Still on the call|Make sense of a pause on a video call.|สาย means line here. วางสาย means to hang up.
ทำไมยังไม่วางสายคะ|tham-mai yang mâi waang sǎai khá|Why haven’t you hung up yet?
รอให้วางก่อนค่ะ|rɔɔ hâi waang gɔ̀ɔn khâ|I’m waiting for you to hang up first.
ถ้าไม่วางล่ะ|thâa mâi waang lâ|And if I don’t?
ก็คุยกันถึงเช้าเลยสิคะ|gɔ̂ khui gan thʉ̌ng cháao ləəi sì khá|Then let’s talk until morning!`)
scene(15,'Bint',`Favourite scene|Talk about Khom Khlang and catch Puinoon’s twist.|ฉาก chàak means scene. Hold the vowel and end on a quiet k.
ชอบฉากไหนในข่มขลังที่สุดคะ|chɔ̂ɔp chàak nǎi nai khòm-khlǎng thîi sùt khá|Which scene in Khom Khlang do you like best?
ฉากที่เราเจอกันค่ะ|chàak thîi rao jəə gan khâ|The one where we meet.
ในเรื่องเหรอคะ|nai rʉ̂ang rə̌ə khá|In the series?
ในชีวิตจริงค่ะ|nai chii-wít jing khâ|In real life.`)
scene(27,'Puinoon',`Who’s blushing?|Recognise a playful excuse and tease back.|เขิน khə̌ən means shy or flustered. Give it a rising tone.
ทำไมหน้าแดงคะ|tham-mai nâa dɛɛng khá|Why are you blushing?
อากาศร้อนค่ะ|aa-gàat rɔ́ɔn khâ|It’s hot.
แต่เปิดแอร์อยู่นะ|tɛ̀ɛ pə̀ət ɛɛ yùu ná|But the air con’s on.
งั้นก็เลิกมองแบบนั้นสิคะ|ngán gɔ̂ lə̂ək mɔɔng bɛ̀ɛp nán sì khá|Then stop looking at me like that!`)
scene(29,'Bint',`Just us two?|Notice how a dinner invitation turns into a date.|สองคน means two people. แค่ makes it just the two of us.
เย็นนี้ไปกินข้าวกันไหมคะ|yen níi pai gin khâao gan mǎi khá|Shall we have dinner tonight?
ไปกันกี่คนคะ|pai gan gìi khon khá|How many of us are going?
แค่เราสองคนค่ะ|khɛ̂ɛ rao sɔ̌ɔng khon khâ|Just the two of us.
อ๋อ ชวนไปเดตนี่เอง|ɔ̌ɔ chuan pai dèet nîi eeng|Oh, so you’re asking me out!`)
scene(33,'Puinoon',`The view|Follow the switch from a scenic view to a compliment.|ตรงหน้า means right in front. Listen for the falling tone in nâa.
วิวสวยไหมคะ|wiu sǔai mǎi khá|Is the view beautiful?
สวยมากค่ะ|sǔai mâak khâ|Absolutely gorgeous.
ยังไม่ได้มองวิวเลยนะ|yang mâi dâi mɔɔng wiu ləəi ná|You haven’t even looked at the view.
มองคนตรงหน้าอยู่ค่ะ|mɔɔng khon trong nâa yùu khâ|I’m looking at the person in front of me.`)
const trips={}
function trip(i,group,data){let [head,...rows]=data.split('\n');units[i]=[...head.split('|'),rows.map(x=>x.split('|'))];trips[i]=group}
trip(4,'Shop',`At the merch booth|Ask the price and check whether you can pay in cash.|ละ marks the price per item. ใบละ means per bag here.
กระเป๋าใบนี้เท่าไหร่คะ|grà-pǎo bai níi thâo-rài khá|How much is this bag?
ใบละสามร้อยบาทค่ะ|bai lá sǎam rɔ́ɔi bàat khâ|Three hundred baht each.
เอาใบหนึ่งค่ะ จ่ายเงินสดได้ไหมคะ|ao bai nʉ̀ng khâ, jàai ngən sòt dâi mǎi khá|I’ll take one. Can I pay in cash?
ได้ค่ะ รับถุงไหมคะ|dâi khâ, ráp thǔng mǎi khá|Yes. Would you like a bag?`)
trip(7,'Travel',`Finding your ride|Check your driver’s destination and agree on a drop-off point.|ลงตรงไหน means where to get out. Let nǎi rise.
ไปอิมแพ็ค เมืองทองธานีใช่ไหมคะ|pai im-phɛ́k mʉang thɔɔng thaa-nii châi mǎi khá|We’re going to IMPACT Muang Thong Thani, right?
ใช่ครับ ลงตรงไหนครับ|châi khráp, long trong nǎi khráp|Yes. Where should I drop you off?
ขอลงหน้าอาคารนี้ค่ะ|khɔ̌ɔ long nâa aa-khaan níi khâ|In front of this building, please.
ได้ครับ ถึงแล้วจะบอกครับ|dâi khráp, thʉ̌ng lɛ́ɛo jà bɔ̀ɔk khráp|Sure. I’ll tell you when we arrive.`)
trip(13,'Eat',`Dinner after the show|Ask for a table and understand a waiting time.|คิว is the English word queue pronounced with a level tone.
มีโต๊ะสำหรับสองคนไหมคะ|mii tó sǎm-ràp sɔ̌ɔng khon mǎi khá|Do you have a table for two?
ตอนนี้ต้องรอคิวค่ะ|tɔɔn-níi tɔ̂ng rɔɔ khiu khâ|There’s a queue at the moment.
รอประมาณกี่นาทีคะ|rɔɔ prà-maan gìi naa-thii khá|Roughly how many minutes is the wait?
ประมาณยี่สิบนาทีค่ะ|prà-maan yîi-sìp naa-thii khâ|About twenty minutes.`)
trip(19,'Shop',`Collecting a preorder|Find the collection desk and show your order number.|รับ means collect here. End ráp by closing your lips.
มารับของที่สั่งไว้ค่ะ|maa ráp khɔ̌ɔng thîi sàng wái khâ|I’m here to collect my preorder.
ขอดูเลขคำสั่งซื้อหน่อยค่ะ|khɔ̌ɔ duu lêek kham-sàng-sʉ́ʉ nɔ̀i khâ|May I see your order number?
นี่ค่ะ ต้องไปรับตรงไหนคะ|nîi khâ, tɔ̂ng pai ráp trong nǎi khá|Here it is. Where do I collect it?
ที่โต๊ะข้าง ๆ ค่ะ|thîi tó khâang khâang khâ|At the next table.`)
trip(25,'Eat',`Ordering to go|Order takeaway and ask for your sauce separately.|กลับบ้าน literally means go home. At a food stall it means takeaway.
ขอผัดไทยหนึ่งที่ค่ะ|khɔ̌ɔ phàt thai nʉ̀ng thîi khâ|One pad Thai, please.
กินนี่หรือกลับบ้านคะ|gin nîi rʉ̌ʉ glàp bâan khá|Eating here or taking away?
กลับบ้านค่ะ แยกซอสได้ไหมคะ|glàp bâan khâ, yɛ̂ɛk sɔ́ɔt dâi mǎi khá|Takeaway. Could I have the sauce separately?
ได้ค่ะ รอสักครู่นะคะ|dâi khâ, rɔɔ sàk khrûu ná khá|Of course. Just a moment, please.`)
trip(30,'Travel',`Back to the airport|Confirm the airport and ask how long the trip takes.|Use นานแค่ไหน to ask how long something takes.
ไปสนามบินสุวรรณภูมิค่ะ|pai sà-nǎam bin sù-wan-ná-phuum khâ|Suvarnabhumi Airport, please.
ขึ้นทางด่วนไหมครับ|khʉ̂n thaang dùan mǎi khráp|Shall I take the expressway?
ขึ้นค่ะ ใช้เวลานานแค่ไหนคะ|khʉ̂n khâ, chái wee-laa naan khɛ̂ɛ nǎi khá|Yes. How long will it take?
ประมาณสี่สิบนาทีครับ|prà-maan sìi sìp naa-thii khráp|About forty minutes.`)
for(const i of [9,10,23])trips[i]='Eat'
for(const i of [3,18,20,21])trips[i]='Travel'
trips[22]='Shop'
const first=i=>[15,20,23,24,26,27,28,29,31,33,34,35].includes(i)&&!trips[i]&&!skits[i]
const speaker=(i,j)=>skits[i]?.[j%2]||((j%2===0)!==first(i)?'HC':trips[i]?'Local':'Partner')
const extras={Shop:[['มีอีกสีไหมคะ','mii ìik sǐi mǎi khá','Do you have another colour?'],['รับบัตรไหมคะ','ráp bàt mǎi khá','Do you take cards?'],['ขอใบเสร็จด้วยค่ะ','khɔ̌ɔ bai-sèt dûai khâ','Could I have a receipt?'],['หมดแล้วค่ะ','mòt lɛ́ɛo khâ','It’s sold out.']],Eat:[['ไม่ใส่พริกค่ะ','mâi sài phrík khâ','No chillies, please.'],['ไม่ใส่หมูค่ะ','mâi sài mǔu khâ','No pork, please.'],['ขอเมนูภาษาอังกฤษได้ไหมคะ','khɔ̌ɔ mee-nuu phaa-sǎa ang-grìt dâi mǎi khá','May I have an English menu?'],['คิดเงินด้วยค่ะ','khít ngən dûai khâ','The bill, please.']],Travel:[['ห้องน้ำอยู่ไหนคะ','hɔ̂ng náam yùu nǎi khá','Where’s the toilet?'],['ออกทางออกไหนคะ','ɔ̀ɔk thaang ɔ̀ɔk nǎi khá','Which exit should I take?'],['ช่วยเปิดมิเตอร์ด้วยค่ะ','chûai pə̀ət míi-təə dûai khâ','Please turn on the meter.'],['จอดตรงนี้ได้เลยค่ะ','jɔ̀ɔt trong níi dâi ləəi khâ','You can stop here, please.']]}
for(let group of Object.values(extras))group.push(['พูดช้า ๆ อีกทีได้ไหมคะ','phûut cháa cháa ìik thii dâi mǎi khá','Could you say that again slowly?'])
let filter='Shop'
function browse(f){filter=f;start(4);let fan=f==='PNB',list=Object.keys(fan?skits:trips).filter(i=>fan||trips[i]===f)
A.innerHTML=`<div class=narrow><h2>${fan?'Bint × Puinoon':'Thailand IRL'}</h2><p class=space>${fan?'Fictional scenes for practising playful Thai. Pick a scene and try either part.':'Need a phrase right now? Tap the speaker for your device’s synthetic Thai voice.'}</p><div class="choice space">${['PNB','Shop','Eat','Travel'].map(x=>`<button class="${x===f?'active':''}" onclick="browse('${x}')">${x}</button>`).join('')}</div>${fan?'':`<div class="panel space">${extras[f].map(v=>`<div class="flex spread phrase"><div><b>${v[2]}</b><div lang=th>${v[0]}</div><small>${v[1]}</small></div><button class=round aria-label="Play Thai" onclick="say('${v[0]}')">${I('volume-2')}</button></div>`).join('')}</div>`}<h3 class=space>Practise a conversation</h3><small>Browse scenes from the full year.</small>${list.map(i=>`<button class=row onclick="lesson(${5*i})"><span class="bubble v${fan?4:1}">${I(fan?'heart':'messages-square')}</span><div><b>${units[i][0]}</b><small>${units[i][1]}</small></div>${I('play')}</button>`).join('')}</div>`}
let role=0
function chooseRole(j){role=j;lesson(d)}
