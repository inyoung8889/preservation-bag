/* Brand and bilingual content are maintained here. Add commissioned images to assets/ and the archive entries when approved. */
const isUpcoming=id=>['scent','image'].includes(id);
const BRAND = '仁映';
const MARK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 225" role="img" aria-label="仁映" focusable="false"><g transform="scale(.71) translate(-6 -34)" fill="currentColor"><path d="M15 167L57 130Q68 120 71 103L84 39H113L106 48H91L78 105V340H69.5V125Q66 130 62 134L20 173ZM128 93.5H298V103H128ZM112 287H307L299 296.5H112Z"/><path fill-rule="evenodd" d="M360 63.5H442V292H369.5V305H360ZM369.5 73V172H432.5V73ZM369.5 181V282.5H432.5V181Z"/><path d="M525.5 53L534.5 44V235L634 337L627 343.5L530 243L438 343.5L431.5 337.5L525.5 235ZM449 193.5H625L617 202.5H449ZM462 194V79H601V194H592V88H471V194Z"/></g></svg>';
const setBrandMark=el=>{el.innerHTML=MARK;};
const copy = {
 en: {menuServices:'Services',exploreAll:'Explore all services',menuBegin:'Begin a commission',guideLoading:'Loading the preservation guide…',guideError:'Open the original preservation guide',skip:'Skip to content',menu:'Menu',home:'Home',bespoke:'Bespoke Services',commissions:'Collections',preservation:'Preservation Bag',about:'About '+BRAND,descriptor:'Bespoke Objects & Sensory Experiences',headline:'The Afterlife of Your Objects',slogan:'Keep it, differently.',discover:'Discover Bespoke',bespokeHeading:'Bespoke\nServices.',bespokeIntro:'Your objects, reimagined in another form. Choose an individual experience or bring together several ways of keeping what matters.',begin:'Begin a private commission',commissionsHeading:'Collections.',commissionsIntro:'Individual objects, each with a history of its own.',archive:'Commission archive',commissionNo:'Commission No. 001',archiveNote:'Concept collections developed as part of the 仁映 art project.',backCommissions:'← Collections',c001Intro:'Selected fragments and sounds of its disassembly are the basis of this collection.',commissionNo2:'Commission No. 002',c002Intro:'Familiar objects, translated into casts that retain their contours and surface traces without reproducing the objects in their entirety.',requestHeading:'Your private\ncommission.',requestIntro:'Imagine another life for an object that matters to you. This is a guided experience, not an order or a request for payment.',objectLabel:'Your object',chooseObject:'Select an object',objectTextile:'Textile or clothing',objectToy:'Toy or keepsake',objectLetter:'Letter or photograph',objectDomestic:'Everyday object',objectOther:'Another object',experienceLabel:'Your experience',methodLabel:'Treatment of the original',intact:'Preserve the original form',disassembly:'Explore disassembly',consentNote:"Disassembly would only take place with the owner's explicit consent in a real commission.",privacy:'No account, personal information, payment or submission is required. Your selections stay on this page.',previewCommission:'Preview your commission',concept:'Your concept',personalCollection:'A personal collection',nothingSent:'This is a preview only. Nothing has been ordered or sent.',editSelection:'Edit your selection',aboutHeading:'The Afterlife\nof Your Objects.',aboutMeaning:"仁映 (Inyoung) brings together two characters: 仁, the kernel of a seed, and 映, to illuminate. Even after an object has lost its purpose, the seed of another life remains within it.",aboutOne:BRAND+' is a bespoke service that transforms meaningful objects into personal collections through form, fragments, sound, scent, and image.',aboutTwo:'We offer another way to keep the things that matter, beyond their original form.',artProject:'An artistic project by Inyoung Kim · 2026',chooseExperience:'Choose at least one experience.',selectService:'Explore this experience'},
 ko: {menuServices:'서비스',exploreAll:'전체 서비스 보기',menuBegin:'제작 의뢰 시작',guideLoading:'보존 안내를 불러오는 중입니다…',guideError:'기존 보존 안내 열기',skip:'본문으로 이동',menu:'메뉴',home:'홈',bespoke:'맞춤 제작',commissions:'컬렉션',preservation:'보존봉투',about:BRAND+' 소개',descriptor:'개인 맞춤형 오브제와 감각적 경험',headline:'당신의 사물, 그 이후의 삶',slogan:'다른 방식으로 간직하다.',discover:'맞춤 제작 살펴보기',bespokeHeading:'맞춤 제작\n서비스.',bespokeIntro:'당신의 소중한 사물을 또 다른 형태로 재해석합니다. 하나의 감각을 선택하거나 여러 방식을 결합하여 간직할 수 있습니다.',begin:'나만의 의뢰 체험하기',commissionsHeading:'컬렉션.',commissionsIntro:'저마다의 이야기를 간직한 사물들.',archive:'개별 의뢰 아카이브',commissionNo:'Commission No. 001',archiveNote:'仁映 예술 프로젝트의 콘셉트 컬렉션입니다.',backCommissions:'← 컬렉션',c001Intro:'해체 과정에서 남겨진 파편과 소리를 바탕으로 한 컬렉션입니다.',commissionNo2:'Commission No. 002',c002Intro:'익숙한 사물의 윤곽과 표면의 흔적을 캐스팅으로 옮겨, 사물을 온전히 복제하지 않고 다른 형태로 간직합니다.',requestHeading:'나만의\n제작 의뢰.',requestIntro:'당신에게 의미 있는 사물의 또 다른 삶을 상상해 보세요. 실제 주문이나 결제가 아닌 가상의 체험입니다.',objectLabel:'간직하고 싶은 사물',chooseObject:'사물을 선택하세요',objectTextile:'직물 또는 의류',objectToy:'인형 또는 기념품',objectLetter:'편지 또는 사진',objectDomestic:'일상 사물',objectOther:'그 외 사물',experienceLabel:'원하는 보존 방식',methodLabel:'원본 사물의 처리 방식',intact:'원본 형태 유지',disassembly:'해체 방식 탐색',consentNote:'실제 제작이라면 해체는 소유자의 명시적인 동의 하에 이루어집니다.',privacy:'계정, 개인정보, 결제 및 전송이 필요하지 않습니다. 선택 내용은 이 페이지 안에만 남습니다.',previewCommission:'맞춤 제작 미리보기',concept:'당신의 제작 구상',personalCollection:'나만의 컬렉션',nothingSent:'미리보기 전용입니다. 주문되거나 전송된 정보는 없습니다.',editSelection:'선택 수정하기',aboutHeading:'당신의 사물,\n그 이후의 삶.',aboutMeaning:"仁映(인영)은 씨앗의 알맹이를 뜻하는 仁과 비추다는 뜻의 映이 만나 이루어진 이름입니다. 사물이 쓰임을 다한 뒤에도 그 안에는 또 다른 삶의 씨앗이 남아 있습니다.",aboutOne:BRAND+'은 형태, 파편, 소리, 향, 이미지를 통해 의미 있는 사물을 개인의 컬렉션으로 재구성하는 맞춤형 서비스입니다.',aboutTwo:'소중한 것들을 본래의 형태 너머로 간직하는 또 다른 방법을 제안합니다.',artProject:'김인영의 예술 프로젝트 · 2026',chooseExperience:'보존 방식을 하나 이상 선택해 주세요.',selectService:'이 방식 선택하기'}
};
const services=[
 {id:'form',name:'FORM',tone:'dark',en:['A new form for a familiar object.','The contours and surfaces of an object are translated into a cast or a sculptural form. Its appearance can be reinterpreted without altering the original.'],ko:['익숙한 사물의 새로운 형태.','사물의 윤곽과 표면을 캐스팅하거나 조각적 형태로 옮깁니다. 원본을 훼손하지 않고도 새로운 형태로 재해석할 수 있습니다.']},
 {id:'fragment',name:'FRAGMENT',tone:'light',en:['Selected parts, individually preserved.','With the owner’s agreement, selected material fragments may be individually collected, documented and packaged as part of a personal collection.'],ko:['개별적으로 간직하는 사물의 일부.','소유자의 동의를 바탕으로 선택한 파편을 개별적으로 수집하고 기록하여 개인의 컬렉션으로 포장합니다.']},
 {id:'sound',name:'SOUND',tone:'red',en:['The sound of what once was.','The sounds of touch, movement, use or disassembly are recorded, then organized into a personal listening experience.'],ko:['한때 존재했던 것의 소리.','사물을 만지고 움직이거나 사용하고 해체할 때 발생하는 소리를 기록하여 개인의 청취 경험으로 구성합니다.']},
 {id:'scent',name:'SCENT',tone:'light',en:['An experience held in scent.','Places, people and memories associated with an object are interpreted as the inspiration for a personal scent.'],ko:['향으로 간직하는 경험.','사물과 관련된 장소, 사람, 기억을 바탕으로 개인의 향을 구상합니다.']},
 {id:'image',name:'IMAGE',tone:'light',en:['A visual record of an object.','The details, textures and changes of an object are recorded through photographs or moving images.'],ko:['사물에 대한 시각적 기록.','사물의 세부 모습, 질감, 변화의 과정을 사진이나 영상으로 기록합니다.']}
];
const objectKeys={textile:'objectTextile',toy:'objectToy',letter:'objectLetter',domestic:'objectDomestic',other:'objectOther'};
const pageIds=['home','bespoke','commissions','commission-001','commission-002','about','preservation'];
let lang='en';try{lang=localStorage.getItem('hiraeth-language')==='ko'?'ko':'en'}catch{}
let activePage='home',openService=null,selectedResult=null;
const q=(s)=>document.querySelector(s),qa=(s)=>[...document.querySelectorAll(s)];
const tr=(key)=>copy[lang][key]||key;
const safeText=(el,value)=>{el.replaceChildren();String(value).split('\n').forEach((part,i)=>{if(i)el.append(document.createElement('br'));el.append(document.createTextNode(part));});};
function menu(open){q('#navigation').hidden=!open;q('.menu-toggle').setAttribute('aria-expanded',String(open));}
let guidePromise=null;
function translateGuide(){
 qa('#preservation [data-'+lang+']').forEach(el=>{
  let copy=el.getAttribute('data-'+lang);
  if(el.matches('.hero-sub'))copy=copy.replace('<br>','<br> ');
  if(lang==='en' && el.matches('.quote'))copy=copy.replace('keeping it unchanged.', '<span class="quote-end">keeping it unchanged.</span>');
  el.innerHTML=copy;
 });
 q('#preservation').setAttribute('aria-label',tr('preservation'));
}
function loadGuide(){
 if(guidePromise)return guidePromise;
 guidePromise=fetch('guide.html?v=bag2').then(response=>{if(!response.ok)throw Error('Guide unavailable');return response.text();}).then(html=>{
  const source=new DOMParser().parseFromString(html,'text/html');
  const original=source.querySelector('main.wrap');
  if(!original)throw Error('Guide content unavailable');
  const target=q('#preservation-content');
  target.replaceChildren(...Array.from(original.childNodes).map(node=>document.importNode(node,true)));
  target.querySelectorAll('a[href^="#"]').forEach(a=>a.setAttribute('href','#preservation/'+a.getAttribute('href').slice(1)));
  const disclaimer=source.querySelector('.disclaimer');
  if(disclaimer){const note=document.createElement('div');note.className='guide-foot';note.append(document.importNode(disclaimer,true));const top=document.createElement('a');top.href='#preservation/top';top.dataset.en='Back to top';top.dataset.ko='맨 위로';top.textContent='Back to top';note.append(top);target.append(note);}
  translateGuide();
 }).catch(()=>{const target=q('#preservation-content');target.replaceChildren();const a=document.createElement('a');a.href='guide.html';a.className='underlink';a.dataset.i='guideError';a.textContent=tr('guideError');target.append(a);guidePromise=null;});
 return guidePromise;
}
function route(){
 const raw=decodeURIComponent(location.hash.slice(1)||'home');
 const selected=raw.startsWith('bespoke/')?services.find(s=>s.id===raw.split('/')[1]):null;
 const guideAnchor=raw.startsWith('preservation/')?raw.split('/')[1]:['use','objects','care','top','precautions'].includes(raw)?raw:null;
 const request=raw==='commission-request'||raw==='bespoke/request';
 const id=selected||request?'bespoke':guideAnchor?'preservation':raw;
 const next=pageIds.includes(id)?id:'home';
 if(next!==activePage||location.hash){window.scrollTo({top:0,behavior:'instant'});}
 activePage=next;pageIds.forEach(p=>q('#'+p).hidden=p!==next);menu(false);
 if(next==='preservation'){loadGuide().then(()=>{if(activePage!=='preservation')return;const anchor=guideAnchor==='precautions'?'care':guideAnchor;if(anchor&&anchor!=='top')q('#preservation #'+CSS.escape(anchor))?.scrollIntoView({block:'start',behavior:'smooth'});});}
 if(request){requestAnimationFrame(()=>q('#commission-request').scrollIntoView({block:'start',behavior:'smooth'}));}
 if(selected){openService=selected.id;renderServices();requestAnimationFrame(()=>q('#info-'+selected.id)?.previousElementSibling?.scrollIntoView({block:'nearest'}));}
 q('.header-brand').style.visibility=next==='home'?'hidden':'visible';
 const labels={home:'headline',bespoke:'bespoke',commissions:'commissions','commission-001':'commissionNo','commission-002':'commissionNo2',about:'about',preservation:'preservation'};
 document.title=BRAND+' — '+tr(labels[next]);
 qa('#navigation a,.desktop-nav a').forEach(a=>{if(a.getAttribute('href')==='#'+(next.startsWith('commission-')?'commissions':next))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
function renderServices(){
 const list=q('#service-list');list.replaceChildren();
 for(const s of services){
  const section=document.createElement('div');
  const btn=document.createElement('button');btn.type='button';btn.className='service-row';btn.setAttribute('aria-expanded',String(openService===s.id));btn.setAttribute('aria-controls','info-'+s.id);
  const name=document.createElement('strong');name.textContent=s.name;const desc=document.createElement('span');const upcoming=isUpcoming(s.id);desc.classList.toggle('coming-soon',upcoming);desc.textContent=upcoming ? (lang==='ko'?'준비 중':'Coming soon') : s[lang][0];const arrow=document.createElement('span');arrow.className='arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='+';
  btn.append(name,desc,arrow);const content=document.createElement('div');content.className='service-content';content.dataset.tone=s.tone;content.id='info-'+s.id;content.hidden=openService!==s.id;
  const p=document.createElement('p');p.textContent=s[lang][1];const a=document.createElement('a');a.href='#bespoke/request';a.className='underlink';a.textContent=tr('selectService');a.onclick=()=>{const box=q('input[name=experience][value='+s.id+']');if(box)box.checked=true;clearPreview();if(location.hash==='#bespoke/request')q('#commission-request').scrollIntoView({block:'start',behavior:'smooth'});};
  content.append(p);if(!isUpcoming(s.id))content.append(a);btn.onclick=()=>{openService=openService===s.id?null:s.id;qa('.service-row').forEach(b=>{const on=b===btn&&openService!==null;b.setAttribute('aria-expanded',String(on));q('#'+b.getAttribute('aria-controls')).hidden=!on;});};
  section.append(btn,content);list.append(section);
 }
}
function renderArchive(){
 for(const [selector,ids,refKey] of [['#archive-grid',['fragment','sound'],'commissionNo'],['#archive-grid-002',['form'],'commissionNo2']]){
  const container=q(selector);container.replaceChildren();
  for(const id of ids){const s=services.find(s=>s.id===id),card=document.createElement('article');card.className='archive-card '+s.tone;
   const logo=document.createElement('span');logo.className='brand-text';setBrandMark(logo);const h=document.createElement('h2');h.textContent=s.name;
   const ref=document.createElement('p');ref.textContent=tr(refKey);
   const line=document.createElement('p');line.textContent=s[lang][0];card.append(logo,h,ref,line);container.append(card);
  }
 }
}
function renderChoices(){
 const checked=new Set(qa('input[name=experience]:checked').map(e=>e.value));const el=q('#experience-options');el.replaceChildren();
 for(const s of services){const label=document.createElement('label');const input=document.createElement('input');input.type='checkbox';input.name='experience';input.value=s.id;input.disabled=isUpcoming(s.id);input.checked=!input.disabled && checked.has(s.id);const span=document.createElement('span');span.textContent=s.name;label.append(input,span);el.append(label);}
}
function showResult(){
 if(!selectedResult)return;const dl=q('#summary');dl.replaceChildren();
 const entries=[[tr('objectLabel'),tr(objectKeys[selectedResult.object])],[tr('experienceLabel'),selectedResult.experiences.map(v=>services.find(s=>s.id===v).name).join(' / ')],[tr('methodLabel'),tr(selectedResult.method)]];
 for(const [k,v] of entries){const dt=document.createElement('dt');dt.textContent=k;const dd=document.createElement('dd');dd.textContent=v;dl.append(dt,dd);}
 q('#request-result').hidden=false;
}
function setLanguage(next){
 lang=next;document.documentElement.lang=lang;try{localStorage.setItem('hiraeth-language',lang)}catch{}
 qa('[data-i]').forEach(el=>safeText(el,tr(el.dataset.i)));qa('.brand-text').forEach(setBrandMark);
 qa('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 translateGuide();renderServices();renderArchive();renderChoices();if(!q('#request-result').hidden)showResult();if(!q('#form-error').hidden)q('#form-error').textContent=tr('chooseExperience');route();
}
q('.menu-toggle').onclick=()=>menu(q('#navigation').hidden);
qa('#navigation a').forEach(a=>a.addEventListener('click',()=>menu(false)));
window.matchMedia('(min-width:1000px)').addEventListener('change',()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!q('#navigation').hidden){menu(false);q('.menu-toggle').focus();}});
qa('[data-lang]').forEach(b=>b.onclick=()=>setLanguage(b.dataset.lang));
q('.skip').addEventListener('click',event=>{
 event.preventDefault();
 menu(false);
 const main=q('#main');
 main.focus({preventScroll:true});
 main.scrollIntoView({block:'start',behavior:'instant'});
});
function clearPreview(){
 selectedResult=null;
 q('#request-result').hidden=true;
 q('#summary').replaceChildren();
}
q('#commission-form').addEventListener('change',clearPreview);
q('#commission-form').addEventListener('submit',e=>{
 e.preventDefault();const data=new FormData(e.target);const experiences=data.getAll('experience');if(!experiences.length){q('#form-error').textContent=tr('chooseExperience');q('#form-error').hidden=false;return;}
 q('#form-error').hidden=true;selectedResult={object:data.get('object'),experiences,method:data.get('method')};showResult();q('#request-result').scrollIntoView({behavior:'smooth',block:'start'});
});
q('#edit-request').onclick=()=>{clearPreview();q('#object').focus();};
window.addEventListener('hashchange',route);setLanguage(lang);


