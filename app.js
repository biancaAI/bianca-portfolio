const music=[["Moonlight Cocktail Halloween🎃🧹🧡", "https://youtu.be/L_1wNyZFW0M"], ["September Air Lyric Video", "https://youtu.be/zXTukE0k8Y4"], ["ウイスキー狂騒曲♪", "https://youtu.be/wCKeXv04B-k"], ["Beans☆Beats", "https://youtu.be/0DzQc8wu2xU"], ["Valentine is mine♪", "https://youtu.be/_lrCTgc23Ng"], ["Gimlet＆Kir 🍸", "https://youtu.be/8xpLCUeJXhw"], ["カニラップ笑", "https://youtu.be/d8ntdVoU4ko"], ["Golden Hour Anthem 〜君にしか作れない歌〜", "https://youtu.be/5x643tBKzHI"]];
const awards=[[12, "札幌すごいAI映画祭 2026冬", ["審査員特別賞「五十嵐賞」"], ["https://x.com/Bianca_AIart_mu/status/2129527940916682759"], ""], [12, "OpenArt「日常ゲーム世界」動画コンテスト", ["優秀賞"], ["https://x.com/OpenArtJA/status/2133799423368978850"], ""], [11, "A New World AIコンテスト（キャラクター部門）", ["特別賞"], ["https://x.com/Bianca_AIart_mu/status/2119399929974227066"], "ツノスケ（カブトムシ型AIbot）"], [11, "Re-ROBO AI Short Movie Fes 2026", ["18歳以上・SFファンタジー部門賞"], ["https://x.com/Bianca_AIart_mu/status/2122661444198232190"], "『Re:はじめまして』"], [11, "Valdir Boss Creation Contest", ["Top 10（8位）"], ["https://x.com/eth_falco/status/2119028122863694099"], ""], [10, "「Ad from Zero」クリエイティブ広告チャレンジ", ["Zumi共創賞"], ["https://x.com/AZ8official_JP/status/2109179048056463683?s=20"], ""], [10, "Pollo AI ゲーム世界動画チャレンジ", ["ラッキー賞"], ["https://x.com/Bianca_AIart_mu/status/2108848847564992670?s=20"], ""], [9, "JACC 甲賀流忍者AIコンテスト", ["情熱クラブ賞"], ["https://x.com/JACC_AI/status/2104522757702930448?s=20"], ""], [9, "Renoise「Seedance 2.5 ワンショット・チャレンジ」", ["アニメ部門グランプリ"], ["https://x.com/Bianca_AIart_mu/status/2094727097550020760"], ""], [9, "SousakuAI Super 30s Creation Cup", ["SF部門優秀賞"], ["https://x.com/Bianca_AIart_mu/status/2099110748895039831"], ""], [8, "JACC AIサマーコンテスト2026", ["グランプリ"], ["https://x.com/Bianca_AIart_mu/status/2086818945965932793", "https://x.com/Bianca_AIart_mu/status/2086820122812092746", "https://x.com/Bianca_AIart_mu/status/2094400163821572176"], ""], [7, "PolloAI「Spider-Verse Reimagined Challenge」", ["4位"], ["https://x.com/Bianca_AIart_mu/status/2081640461761167372"], ""], [7, "HappyHorse Carousel Transformation Challenge", ["Featured"], ["https://x.com/itsPolloAI/status/2074734037864952081?s=20"], ""], [6, "PolloAI「Score Big! PolloAI World Cup Bounty」", ["6位入賞"], ["https://x.com/Bianca_AIart_mu/status/2065050851316834590"], ""], [6, "JACC × 大阪焼肉・ホルモンふたご「ふたごスロット広告コンテスト」", ["準グランプリ"], ["https://x.com/Bianca_AIart_mu/status/2071177867262877857", "https://x.com/Bianca_AIart_mu/status/2072292500103209463"], ""], [6, "Plaud × CapCut AIで新入社員の悩み解決", [], ["https://x.com/Bianca_AIart_mu/status/2062145846146388164?s=20"], ""], [5, "Pollo AIモーションコンテスト", ["グローバル部門：注目作品選出", "日本エリア限定部門：クリエイティブ賞"], ["https://x.com/Bianca_AIart_mu/status/2050394690227413363"], ""], [5, "AI Creator Quest 01", ["最優秀賞"], ["https://x.com/Bianca_AIart_mu/status/2056686569730502752?s=20"], "IP / キャラクターPV部門から総合受賞"], [5, "LOOP 2126 SNS2126 オープンコール", ["グランプリ"], ["https://www.instagram.com/reel/DWdVgXKjJya/?utm_source=ig_web_copy_link&xtok=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA=="], ""], [5, "Unbound Dreams: AI Big Screen Video Contest 2026", ["Visual Impact Award"], ["https://x.com/Bianca_AIart_mu/status/2043534101555315179"], ""], [5, "Pollo AIワークフローチャレンジ", ["入賞"], ["https://x.com/PolloAIJP/status/2059191144211505313?s=20"], ""], [3, "いい(11)サイレント 映像アワード", ["グランプリ"], ["https://x.com/Bianca_AIart_mu/status/2037866416553287776"], ""], [2, "第1回 KONGAN☓JACC", ["インパクト賞"], ["https://x.com/Bianca_AIart_mu/status/2023729896644919585"], ""], [2, "にいがたAI文化祭", ["特別賞：にいがたAIビジネス株式会社賞"], ["https://x.com/Bianca_AIart_mu/status/2023013505319018960", "https://x.com/Bianca_AIart_mu/status/2031701680161517745"], ""], [2, "川越 AI VIDEO AWARDS 2026", ["2位"], ["https://x.com/Bianca_AIart_mu/status/2021407547035615443"], ""]],finals=["くりえみAIフィルムコンテスト / KURIEMI AI SHORT FILM CONTEST", "AI WINTER MAGIC 2026", "太秦歴史AIショートコンテスト 2026", "PARKOUR TOP OF JAPAN YOKOSUKA 2026 AIクリエイティブ・アワード"];
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const movies=[
 ['SousakuAI Super 30s Creation Cup','Sci-Fi',9],['JACC AIサマーコンテスト','Fantasy',10],['Re:はじめまして','Short Film',3],['花札花魁','Action'],['無敵のターキー','Sitcom'],['LOOP 2126','Experimental',18],
 ...music.slice(0,6).map(([name,url])=>[name.replace(/[🎃🧹🧡🍸♪]/gu,'').trim(),'Music Video',url]),
 ['ワンショット・チャレンジ','Animation',8],['Merry Christmas → Happy New Year','Fantasy'],['焼き芋トラックを追いかける','Action'],null,['特殊詐欺アジトを壊滅せよ','Action']]
const favorites=[3, 13, 4, 14, 16, 17]
const favoriteNames=["花札花魁（横型）", "Merry Christmas → Happy New Year", "無敵のターキー", "焼き芋トラックを追いかける", "特殊詐欺アジトを壊滅せよ", "摩多羅の祭文"]
movies[17]=['','Short Film']
favorites.forEach((id,k)=>movies[id][0]=favoriteNames[k])
const musicIds=[6,7,8,9,10,11,18,19]
music.slice(6).forEach(([title,url],k)=>movies[18+k]=[title,'Music Video',url])
const signature=20
movies[signature]=['和楽器バンド～紅金の宴～','Signature / 代表作','https://youtube.com/shorts/Hs3eYcLzIts']
const additions=[
 ['泥棒は三人いた｜THREE THIEVES','Short Film','pv0XPs7RMKw'],
 ['GREEN LINE','Short Film','h811TJVoti0'],
 ['交差点のワルツ','Short Film','-JkngWG_oyM'],
 ['全員関西弁の80年代アメリカ結婚式で「異議あり」が出た結果','Sitcom','QHjwosVL01Q'],
 ['きみの仮装で、あいにいく','Short Film','CNFqNMYWXgs'],
 ['23:59:00 — One Minute in New York','Short Film','LGvYEZOQnKc'],
 ['覚醒剣戟バトル','Action','3SvZ0HBBrE4'],
 ['Let’s Go!! 新潟♬','PV','2Da4exuPosw'],
 ['おいでよ淡路島','空想PV','2IV74ZKmlzc'],
 ['行こうよ仙台♬','空想PV','-RsjbqB2rbA'],
 ['Arigatou ~thank you, eternally~','Music Video','PPFQJ5wVBp4']
]
const newWorks=[]
additions.forEach(([title,type,key],n)=>{
 const id=21+n
 movies[id]=[title,type,'https://youtu.be/'+key]
 if(type==='Music Video')musicIds.push(id)
 else newWorks.push(id)
})
movies[32]=['急いでんねん！2026総集編（全40話）','Sitcom','https://youtu.be/bEc93bjc8fI']
movies[33]=['なんなんもぉぉぉ！2026総集編（全39話）','Sitcom','https://youtu.be/Z9qSf3C4_0w']
movies[34]=['桜の双龍を呼び覚ます‼春の和楽器バンド🌸','Shorts','https://youtube.com/shorts/T85eXEiRv08']
const opening=[signature,34,32,33,...newWorks]
const selected=[...opening,...favorites]
const picks=new Set([signature,33,21,28,3,17])
const badge=i=>picks.has(i)?`<em class="pick" aria-label="おすすめ"><svg aria-hidden="true"><use href="#point"/></svg>Bianca’s Pick</em>`:''
const featured=[...opening,31,11,17,19,3,7,12,6,10,13,18,2,8,4,9,5,14,0,16,1],pad=n=>String(n).padStart(2,'0')
$('#music sup').textContent=pad(musicIds.length)
const modal=$('dialog'),video=$('#screen'),motion=matchMedia('(prefers-reduced-motion: reduce)')
const layers=all('.cinema video'),choices=all('.sequences button[data-index]')
const bgButton=$('#motion'),host=$('#youtube'),alt=$('#alternative')
let current=0,paused=motion.matches||!!navigator.connection?.saveData,active=0,pending=-1
function loadLayer(i){
 const v=layers[i]
 if(!v.hasAttribute('src'))v.src='assets/lights'+['','-b','-c'][i]+'.mp4'
 return v
}
function sync(){
 bgButton.setAttribute('aria-label',paused?'背景を再生':'背景を停止')
 bgButton.title=bgButton.getAttribute('aria-label')
 bgButton.textContent=paused?'▶':'Ⅱ'
 const run=!paused&&!modal.open&&!document.hidden
 layers.forEach((v,i)=>{
  if(!run||(i!==active&&i!==pending)){v.pause();return}
  loadLayer(i).muted=true
  v.play().catch(e=>{if(e.name==='NotAllowedError'){paused=true;sync()}})
 })
}
function selectLoop(i){
 if(i===active&&pending===-1)return
 pending=i
 const v=loadLayer(i)
 if(v.readyState>0)v.currentTime=0
 paused=false
 sync()
}
layers.forEach((v,i)=>{
 v.addEventListener('playing',()=>{
  if(i!==pending)return
  pending=-1;active=i
  layers.forEach((layer,j)=>{
   layer.classList.toggle('on',j===i)
   if(i!==j)layer.pause()
   choices[j].setAttribute('aria-pressed',i===j)
  })
 })
 v.addEventListener('timeupdate',()=>{
  if(i!==active||pending!==-1||v.paused||paused||document.hidden||modal.open)return
  const next=(i+1)%layers.length
  if(v.currentTime>13.5)loadLayer(next).preload='auto'
  if(v.currentTime>=16.35)selectLoop(next)
 })
 v.addEventListener('error',()=>{if(pending===i)pending=-1})
 choices[i].onclick=()=>selectLoop(i)
})
bgButton.onclick=()=>{paused=!paused;sync()}
motion.onchange=e=>{paused=e.matches;sync();pause(paused)}
document.addEventListener('visibilitychange',sync)
sync()
function clearPlayer(){
 video.pause();video.removeAttribute('src');video.load();video.hidden=true
 host.replaceChildren();host.hidden=true
}
function play(title,link,id){
 const yt=link?.match(/(?:youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/)
 $('#movieTitle').textContent=title
 const original=$('#original')
 original.hidden=!link
 if(link){original.href=link;original.target='_blank';original.rel='noopener';original.textContent=yt?'YouTubeで開く ↗':'関連投稿 ↗'}
 modal.classList.toggle('portrait',!!link?.includes('/shorts/'))
 modal.showModal();sync()
 function render(embed){
  clearPlayer()
  alt.hidden=!(yt&&id!=null&&location.protocol!=='file:')
  alt.textContent=embed?'再生できない場合は直接再生':'YouTubeで再生'
  alt.onclick=()=>render(!embed)
  $('#duration').textContent=embed?'YouTube':'本編'
  if(embed){
   const frame=document.createElement('iframe')
   frame.title=title
   frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
   frame.allowFullscreen=true
   frame.referrerPolicy='strict-origin-when-cross-origin'
   frame.src='https://www.youtube-nocookie.com/embed/'+yt[1]+'?autoplay=1&playsinline=1&rel=0'
   host.hidden=false;host.append(frame)
  }else{
   video.poster=artwork(id);video.hidden=false;video.muted=false;video.src='assets/'+id+'.mp4'
   video.play().catch(()=>{})
  }
 }
 render(yt&&(location.protocol!=='file:'||id==null))
}
function preview(i){
 const [title,,ref]=movies[i]
 play(title,typeof ref==='number'?awards[ref][3][0]:ref,typeof ref==='string'?null:i)
}

$('.cover').onclick=()=>preview(featured[current])
$('.bar button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{clearPlayer();sync()}
function artwork(id,small=false){
 return 'assets/'+(small?'t':'')+(id===10?'valentine-164':id)+'.webp'
}
let flip
function swap(n){
 const direction=Math.sign(n-current)
 current=(n+featured.length)%featured.length
 const i=featured[current]
 $('.cover .pick')?.remove()
 $('.cover').insertAdjacentHTML('beforeend',badge(i))
 const cover=$('.cover'),photo=$('.cover img')
 const src=artwork(i)
 if(photo.getAttribute('src')!==src){
  cover.style.backgroundImage='url("'+artwork(i,true)+'")'
  photo.style.opacity='0'
  photo.onload=()=>{if(photo.getAttribute('src')===src)photo.style.opacity='1'}
  photo.src=src
 }
 $('.middle img').src=artwork(featured[(current+1)%featured.length],true)
 $('.back img').src=artwork(featured[(current+2)%featured.length],true)
 $('.caption strong').textContent=movies[i][0]
 $('.cover').setAttribute('aria-label',(picks.has(i)?'おすすめ、':'')+movies[i][0]+'を再生')
 $('.caption small').textContent=pad(current+1)+' / '+pad(featured.length)
 if(direction&&!motion.matches){
  flip?.cancel()
  flip=$('.sheet').animate([
   {transform:`translate(${direction*5}%,-2%) rotate(${direction*4}deg)`},
   {transform:'translate(0,0) rotate(0deg)'}
  ],{duration:235,easing:'cubic-bezier(.18,.82,.25,1)'})
 }
}
swap(0)
all('.caption button').forEach((b,i)=>b.onclick=()=>swap(current+(i?1:-1)))
let swipe
const stage=$('.stage')
stage.addEventListener('touchstart',e=>{
 swipe=e.touches.length===1 && e.target.closest('.cover') ? e.touches[0] : null
},{passive:true})
stage.addEventListener('touchcancel',()=>{swipe=null})
stage.addEventListener('touchend',e=>{
 if(!swipe)return
 const end=e.changedTouches[0],dx=swipe.clientX-end.clientX,dy=swipe.clientY-end.clientY
 swipe=null
 if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)){
  if(e.cancelable)e.preventDefault()
  swap(current+Math.sign(dx))
 }
},{passive:false})
const icon='<svg><use href="#play"/></svg>'
const tape=featured
$('.track').innerHTML=[0,1].map(k=>'<div '+(k?'aria-hidden="true"':'')+'>'+tape.map(i=>`<button data-film="${i}" tabindex="${-k}" aria-label="${movies[i][0]}"><img src="${artwork(i,true)}" alt="">${icon}</button>`).join('')+'</div>').join('')
function pause(state){
 $('.track').classList.toggle('paused',state)
 $('#pause').textContent=state?'▶':'Ⅱ'
 $('#pause').setAttribute('aria-label','作品の横スクロールを'+(state?'再開':'停止'))
}
pause(motion.matches)
$('#pause').onclick=()=>pause(!$('.track').classList.contains('paused'))
function card(i){let [title,type]=movies[i];return `<button class="card" data-film="${i}"><div><img loading="lazy" src="${artwork(i,i!==20&&i!==34)}" alt="">${icon}${badge(i)}</div><small>${type}</small>${title}</button>`}
const toggle=$('#pick-toggle')
function showWorks(onlyPicks){
 const list=onlyPicks?selected.filter(i=>picks.has(i)):selected
 toggle.setAttribute('aria-pressed',String(onlyPicks))
 $('#pick-toggle span').textContent=onlyPicks?'すべて見る':'おすすめだけ見る'
 $('#pick-toggle b').textContent=pad(onlyPicks?selected.length:picks.size)
 $('.grid').classList.toggle('filtered',onlyPicks)
 $('.grid').innerHTML=list.map(card).join('')
}
toggle.onclick=()=>showWorks(toggle.getAttribute('aria-pressed')!=='true')
showWorks(false)
const compactMV=[7,31,18]
const mainMV=musicIds.filter(id=>!compactMV.includes(id))
$('.albums').innerHTML=[...mainMV,...compactMV].map(i=>`<article class="${compactMV.includes(i)?'compact':''}">${card(i)}<button class="ytplay" data-film="${i}" aria-label="${movies[i][0]}をページ内で再生">YouTube ▶</button></article>`).join('')
document.addEventListener('click',e=>{const b=e.target.closest('[data-film]');if(b)preview(+b.dataset.film)})
const honors=awards.filter(a=>a[2].length)
const imageCount=honors.filter(a=>a[1].startsWith('A New World AI')).length
$('#films').textContent=honors.length-imageCount
$('#images').textContent=imageCount
$('#wins').textContent=honors.length

$('#final').textContent=pad(finals.length)
$('.seal b').textContent=honors.length
$('#prizes').innerHTML=awards.map(([month,name,prizes,links,note])=>`<div class="row"><small>2026.${pad(month)}</small><span>${name}${note?'<em>'+note+'</em>':''}</span><b>${prizes.join('<br>')||'賞名未記載'}</b><div>${links.map((l,i)=>`<a aria-label="${name} 関連投稿${i+1}" href="${l}" target="_blank" rel="noopener">${links.length>1?i+1:''}↗</a>`).join('')}</div></div>`).join('')
$('#finalists').innerHTML=finals.map((n,i)=>`<div class="row"><small>${pad(i+1)}</small><span>${n}</span></div>`).join('')
function menu(open){$('nav').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'))
all('header a').forEach(a=>a.onclick=()=>menu(false))
document.onkeydown=e=>{
 if(e.key==='Escape')menu(false)
 if(!modal.open&&scrollY<innerHeight*.45&&['ArrowRight','ArrowLeft'].includes(e.key))swap(current+(e.key==='ArrowRight'?1:-1))
}
document.querySelector(".ribbon").addEventListener('touchstart',()=>pause(true),{passive:true})
if(!motion.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:570,easing:'ease-out'});observer.unobserve(target)}}))
 all('h2,.stats').forEach(el=>observer.observe(el))
}



