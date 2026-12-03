(function(){
var C=window.SODFA_CONFIG,$=function(i){return document.getElementById(i)};
var ROOMS=[['general','🌍 الغرفة العامة'],['boys','👦 شباب'],['girls','👧 بنات'],['egypt','🇪🇬 مصر'],['ksa','🇸🇦 السعودية'],['dz','🇩🇿 الجزائر'],['sy','🇸🇾 سوريا'],['iq','🇮🇶 العراق'],['ps','🇵🇸 فلسطين'],['ma','🇲🇦 المغرب'],['jo','🇯🇴 الأردن'],['ly','🇱🇾 ليبيا'],['ye','🇾🇪 اليمن'],['om','🇴🇲 عُمان'],['tn','🇹🇳 تونس'],['sd','🇸🇩 السودان'],['kw','🇰🇼 الكويت'],['lb','🇱🇧 لبنان'],['bh','🇧🇭 البحرين'],['ae','🇦🇪 الإمارات'],['qa','🇶🇦 قطر'],['km','🇰🇲 جزر القمر'],['dj','🇩🇯 جيبوتي']];
document.querySelectorAll('.lch').forEach(function(e){e.href=C.channelUrl});document.querySelectorAll('.lbt').forEach(function(e){e.href=C.botUrl});$('lb').href=C.botUrl;$('lc').href=C.channelUrl;$('t1').href=C.channelUrl;$('t2').href=C.botUrl;
window.tog=function(i){$(i).classList.toggle('show')};
var FL={},counts={};ROOMS.forEach(function(r){FL[r[0]]=r[1].split(' ')[0]});
function showRooms(){clear();cur={type:'none'};if(presRef){presRef.remove();presRef=null}$('chatview').style.display='none';$('roomsview').style.display='block';document.querySelectorAll('.room').forEach(function(e){e.classList.remove('a')});$('side').classList.remove('show');$('users').classList.remove('show')}window.showRooms=showRooms;
function buildCards(){var rv=$('roomsview');rv.innerHTML='<div class="botc"><div class="boti">🤖</div><h2>بوت صدفة على تيليجرام</h2><p>بوت دردشة مجهولة على تيليجرام</p><ul><li>🎲 دردشة عشوائية مع ناس غرباء</li><li>🕶 هويتك مخفية</li><li>✅ من غير تسجيل</li><li>🆓 مجاني</li></ul><a class="tgb lbt" target="_blank" rel="noopener">افتح البوت في تيليجرام</a><a class="tgs lch" target="_blank" rel="noopener">✈ انضم لقناتنا</a></div>'.replace('class="tgb lbt"','class="tgb" href="'+C.botUrl+'"').replace('class="tgs lch"','class="tgs" href="'+C.channelUrl+'"')+'<h2>اختار غرفة</h2>';ROOMS.forEach(function(r){var c=document.createElement('div');c.className='card';var s=document.createElement('div');s.className='ct';s.innerHTML='<span>'+FL[r[0]]+'</span> غرفة '+r[1].replace(/^\S+\s/,'')+' <b id="c_'+r[0]+'">0</b>';var b=document.createElement('button');b.textContent='دخول الغرفة';b.onclick=function(){openRoom(r[0])};c.appendChild(s);c.appendChild(b);rv.appendChild(c);db.ref('presence/'+r[0]).on('value',function(x){var n=x.val()?Object.keys(x.val()).length:0;var e=$('c_'+r[0]);if(e)e.textContent=n+' 👥'})})}
if(window.innerWidth<=760)$('menu2').style.display='inline-block';
if(!C.firebase.apiKey){$('e1').textContent='الموقع لسه متظبطش (config.js فاضي)';}
if(C.adsenseClient){var as=document.createElement('script');as.async=true;as.crossOrigin='anonymous';as.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+C.adsenseClient;document.head.appendChild(as);
 [['ad-top',C.adsenseSlotTop],['ad-bottom',C.adsenseSlotBottom]].forEach(function(x){if(!x[1])return;var e=$(x[0]);e.classList.add('on');var i=document.createElement('ins');i.className='adsbygoogle';i.style.display='block';i.setAttribute('data-ad-client',C.adsenseClient);i.setAttribute('data-ad-slot',x[1]);i.setAttribute('data-ad-format','auto');i.setAttribute('data-full-width-responsive','true');e.appendChild(i);try{(adsbygoogle=window.adsbygoogle||[]).push({})}catch(_){}})}
var unreadRooms=0,auth,db,me=null,cur={type:'room',id:'general'},offs=[],presRef=null,unread={};
var ready=!!C.firebase.apiKey;
if(ready){firebase.initializeApp(C.firebase);auth=firebase.auth();db=firebase.database();}
function t(s){return document.createTextNode(s)}
function esc(){}
// step 1
var visited={1:0,2:0};try{visited=JSON.parse(localStorage.getItem('sc_v')||'{"1":0,"2":0}')}catch(_){}function mv(k){visited[k]=1;try{localStorage.setItem('sc_v',JSON.stringify(visited))}catch(_){}}['click','touchstart','mousedown'].forEach(function(ev){$('t1').addEventListener(ev,function(){mv(1)});$('t2').addEventListener(ev,function(){mv(2)})});
var vbn=0;$('vb').onclick=function(){vbn++;if(!(visited[1]&&visited[2])&&vbn<2){$('e1').textContent='افتح الرابطين الأول وبعدين اضغط تحقق';return}$('s1').style.display='none';$('s2').style.display='block';mkCap()};
var photo='';$('ph').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var cv=document.createElement('canvas');cv.width=cv.height=96;var x=cv.getContext('2d'),s=Math.min(im.width,im.height);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,96,96);photo=cv.toDataURL('image/jpeg',0.6);var p=$('pv');p.textContent='';p.innerHTML='';var i=document.createElement('img');i.src=photo;p.appendChild(i)};im.src=r.result};r.readAsDataURL(f)};
// captcha
var capOk=false,tsId=null;
function mkCap(){var b=$('capbox');b.innerHTML='';
 if(C.turnstileSiteKey){var s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.onload=function(){var d=document.createElement('div');b.appendChild(d);tsId=turnstile.render(d,{sitekey:C.turnstileSiteKey,callback:function(){capOk=true}})};document.head.appendChild(s);return}
 var d=document.createElement('div');d.className='cap';d.innerHTML='<span style="display:flex;align-items:center"><input type="checkbox" id="cb"> I\'m not a robot</span><small style="color:#888">check</small>';b.appendChild(d);
 var st=Date.now();$('cb').onchange=function(){capOk=this.checked&&(Date.now()-st>1500)}}
function valid(){var n=clean($('nm').value);$('e2').textContent='';
 if(n.length<2){$('e2').textContent='اكتب اسم (2 حروف على الأقل)';return null}
 if(!$('age').checked){$('e2').textContent='لازم تأكد إن عمرك 18+';return null}
 if(!capOk){$('e2').textContent='اثبت إنك مش روبوت';return null}
 return{name:n,gender:$('gn').value,photo:photo}}
function fail(e){$('e2').textContent='حصل خطأ: '+(e&&e.code||e)}
$('gst').onclick=function(){if(!ready)return;var p=valid();if(!p)return;sessionStorage.p=JSON.stringify(p);auth.signInAnonymously().catch(fail)};
$('gb').onclick=function(){if(!ready)return;var p=valid();if(!p)return;sessionStorage.p=JSON.stringify(p);auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(fail)};
function logout(){if(presRef)presRef.remove();auth.signOut();location.reload()}window.logout=logout;
if(ready)auth.onAuthStateChanged(function(u){if(!u)return;var p=sessionStorage.p?JSON.parse(sessionStorage.p):null;
 var go=function(prof){me={uid:u.uid,name:prof.name,gender:prof.gender,photo:prof.photo||'',hidden:!!prof.hidden};$('login').style.display='none';document.body.classList.add('in');start()};
 db.ref('users/'+u.uid).once('value').then(function(s){var v=s.val();
  if(p){p.photo=p.photo||u.photoURL||'';db.ref('users/'+u.uid).set({name:p.name,gender:p.gender,photo:p.photo,ts:firebase.database.ServerValue.TIMESTAMP}).then(function(){go(p)})}
  else if(v){go(v)}else{auth.signOut()}})});
function start(){db.ref('vip/'+me.uid).once('value').then(function(s){me.vip=!!s.val();if(me.vip)db.ref('users/'+me.uid).update({vipf:true});if(me.vip){$('ad-top').style.display=$('ad-bottom').style.display='none'}});loadPrefs();db.ref('notif/'+me.uid).limitToLast(30).on('value',function(s){nf=s.val()||{};var n=Object.keys(nf).filter(function(k){return !nf[k].seen}).length;var fq=Object.keys(nf).filter(function(k){return nf[k].type=='fr'}).length;$('fbd').textContent=fq||'';$('bell').textContent=(unreadRooms+n)||'إشعار'});
 db.ref('blocks/'+me.uid).on('value',function(s){bl=s.val()||{};if($('blw').style.display=='flex')drawBlocks()});
 db.ref('friends/'+me.uid).on('value',function(s){fr=s.val()||{};if($('frl'))drawFriends()});
 var rl=$('rooms');ROOMS.forEach(function(r){var d=document.createElement('div');d.className='room';d.id='r_'+r[0];d.appendChild(t(r[1]));d.onclick=function(){openRoom(r[0])};rl.appendChild(d);
  d.watch=function(){if(d.w)return;d.w=1;var qq=db.ref('rooms/'+r[0]+'/messages').orderByChild('ts').limitToLast(1),live=false;qq.on('child_added',function(){if(!live)return;if(!(cur.type=='room'&&cur.id==r[0])){var dot=d.querySelector('.n');if(!dot){dot=document.createElement('span');dot.className='n';d.appendChild(dot);unreadRooms++;$('bell').textContent=unreadRooms;}}});qq.once('value').then(function(){live=true})}});
 db.ref('inbox/'+me.uid).on('value',function(s){var l=$('dmlist');l.innerHTML='';var v=s.val()||{};inb=v;
  Object.keys(v).filter(function(k){return !bl[k]}).sort(function(a,b){return v[b].ts-v[a].ts}).forEach(function(k){var d=document.createElement('div');d.className='room';d.appendChild(t(v[k].name));d.appendChild(badge(k));
   if(unread[k]){var n=document.createElement('span');n.className='n';n.textContent='●';d.appendChild(n)}
   d.onclick=function(){openDM(k,v[k].name)};l.appendChild(d)})});
 buildCards();showRooms()}
function clear(){offs.forEach(function(f){f()});offs=[];$('msgs').innerHTML='';$('ulist').innerHTML=''}
function openRoom(id){clear();var _e=$('r_'+id);if(_e&&_e.watch)_e.watch();cur={type:'room',id:id};$('roomsview').style.display='none';$('chatview').style.display='flex';
 document.querySelectorAll('.room').forEach(function(e){e.classList.remove('a')});var el=$('r_'+id);if(el){el.classList.add('a');var nd=el.querySelector('.n');if(nd){nd.remove();unreadRooms=Math.max(0,unreadRooms-1);$('bell').textContent=unreadRooms||'إشعار'}}
 $('ctitle').textContent=ROOMS.filter(function(r){return r[0]==id})[0][1].replace(/^\S+\s/,'');
 if(presRef)presRef.remove();presRef=db.ref('presence/'+id+'/'+me.uid);presRef.onDisconnect().remove();presRef.set({name:me.name,gender:me.gender});
 var pr=db.ref('presence/'+id);var h=pr.on('value',function(s){var l=$('ulist');l.innerHTML='';var v=s.val()||{},c=0;
  Object.keys(v).forEach(function(k){c++;var d=document.createElement('div');d.className='u '+(v[k].gender=='f'?'f':'m2');d.appendChild(av(k,v[k].name));d.appendChild(t(v[k].name));d.appendChild(badge(k));if(k!=me.uid)d.onclick=function(){sheet(k,v[k].name)};l.appendChild(d)});srch($('us').value);$('cnt').textContent=c+' في الغرفة'});
 offs.push(function(){pr.off('value',h)});
 var q=db.ref('rooms/'+id+'/messages').orderByChild('ts').limitToLast(40);
 var h2=q.on('child_added',function(s){addMsg(s.val(),s.key,'rooms/'+id+'/messages/'+s.key)});
 offs.push(function(){q.off('child_added',h2)});$('side').classList.remove('show');$('users').classList.remove('show')}
var pc={};function getUser(uid){if(uid==me.uid)return Promise.resolve({photo:me.photo,gender:me.gender});if(!pc[uid])pc[uid]=db.ref('users/'+uid).once('value').then(function(s){return s.val()||{}});return pc[uid]}
function av(uid,name){var d=document.createElement('span');d.className='av';d.textContent=(name||'?').charAt(0);getUser(uid).then(function(u){if(u.photo){var i=document.createElement('img');i.src=u.photo;i.onerror=function(){i.remove();gav(d,u.gender)};d.textContent='';d.appendChild(i)}else gav(d,u.gender)});return d}
function badge(uid){var b=document.createElement('small');b.className='gb';getUser(uid).then(function(u){if(u.gender){b.className+=u.gender=='f'?' gf':' gm';b.textContent=u.gender=='f'?'♀':'♂'}});return b}
function gav(d,g){if(!g)return;d.className+=' '+(g=='f'?'gf':'gm');d.textContent=g=='f'?'♀':'♂'}
window.saveSettings=function(){var hide=$('hp').checked;if(hide===!!me.hidden){$('set').style.display='none';return}
 var full=me.full||me.photo||'';
 if(hide){me.full=full;db.ref('private/'+me.uid+'/photo').set(full);db.ref('users/'+me.uid).update({photo:'',hidden:true});me.photo='';me.hidden=true}
 else{db.ref('private/'+me.uid+'/photo').once('value').then(function(s){var p=s.val()||me.full||'';me.photo=p;me.hidden=false;db.ref('users/'+me.uid).update({photo:p,hidden:false})})}
 $('set').style.display='none'};
function pair(a,b){return a<b?a+'_'+b:b+'_'+a}
function openDM(peer,name){clear();cur={type:'dm',id:peer,name:name};unread[peer]=0;$('roomsview').style.display='none';$('chatview').style.display='flex';
 document.querySelectorAll('.room').forEach(function(e){e.classList.remove('a')});
 $('ctitle').textContent='رسائل خاصة مع '+name+' ';var bb=document.createElement('button');bb.textContent='⛔ حظر';bb.className='bblk';bb.onclick=function(){sheet(peer,name)};$('ctitle').appendChild(bb);
 var q=db.ref('dms/'+pair(me.uid,peer)).orderByChild('ts').limitToLast(80);
 var h=q.on('child_added',function(s){var v=s.val();v.name=v.from==me.uid?me.name:name;addMsg(v,s.key,null)});
 offs.push(function(){q.off('child_added',h)});$('side').classList.remove('show')}
function addMsg(v,key,path){var box=$('msgs'),own=v.uid==me.uid||v.from==me.uid,peer=v.uid||v.from;if((ign[peer]||bl[peer])&&!own)return;
 var row=document.createElement('div');row.className='row'+(own?' mine':'');row.appendChild(av(peer,v.name));
 var rb=document.createElement('div');rb.className='rb';var nm=document.createElement('span');nm.className='nm';nm.textContent=v.name||'';nm.appendChild(badge(peer));
 getUser(peer).then(function(u){if(u.gender)nm.classList.add(u.gender=='f'?'gf':'gm')});
 if(!own)nm.onclick=function(){sheet(peer,v.name)};rb.appendChild(nm);rb.appendChild(t(' : '));
 var tx=document.createElement('span');tx.className='tx';tx.textContent=v.text||'';rb.appendChild(tx);if(v.img){var ig=document.createElement('img');ig.className='pic';ig.loading='lazy';ig.src=v.img;ig.onclick=function(){window.open(v.img)};rb.appendChild(document.createElement('br'));rb.appendChild(ig)}mediaLink(v.text||'',rb);
 getUser(peer).then(function(u){if(u.vip!==undefined||1){}if(u.nc&&HEX.test(u.nc)&&u.vipf){nm.style.color=u.nc}if(u.bg&&HEX.test(u.bg)&&u.vipf){row.style.background=u.bg+'55'}if(u.vipf){var st=document.createElement('small');st.className='vb';st.textContent='★';nm.appendChild(st)}});
 var tm=document.createElement('small');tm.className='tm';var dt=new Date(typeof v.ts=='number'?v.ts:Date.now());tm.textContent=dt.getHours()+':'+('0'+dt.getMinutes()).slice(-2);rb.appendChild(tm);row.appendChild(rb);
 if(!own){var rp=document.createElement('i');rp.className='fl';rp.textContent='⚑';rp.title='إبلاغ';rp.onclick=function(){rp.textContent='✓';rp.style.color='#4caf50'};row.appendChild(rp)}
 var near=box.scrollHeight-box.scrollTop-box.clientHeight<120;box.appendChild(row);if(near||own)box.scrollTop=box.scrollHeight}

var bl={},inb={},nf={},fr={},ign=JSON.parse(localStorage.ign||'{}'),prefs=JSON.parse(localStorage.prefs||'{}');
function loadPrefs(){document.body.style.setProperty('--fs',(prefs.fs||16)+'px');db.ref('users/'+me.uid).once('value').then(function(s){var v=s.val()||{};me.nc=v.nc||'';me.bg=v.bg||'';me.nodm=!!v.nodm})}
function clean(s){return String(s||'').replace(/[\u0000-\u001f\u007f<>\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').replace(/\s+/g,' ').trim()}
var HEX=/^#[0-9a-fA-F]{6}$/;
window.openSettings=function(){if(me.photo||me.full){$('myph').src=me.photo||me.full;$('myph').style.display='inline-block'}$('hp').checked=!!me.hidden;$('nodm').checked=!!me.nodm;$('fs').value=prefs.fs||16;$('nc').value=me.nc||'#ffd54f';$('bgc').value=me.bg||'#2a2f55';$('vipbox').style.display=me.vip?'block':'none';$('vipnote').style.display=me.vip?'none':'block';$('set').style.display='flex'};
var _ss=window.saveSettings;window.saveSettings=function(){prefs.fs=+$('fs').value;localStorage.prefs=JSON.stringify(prefs);document.body.style.setProperty('--fs',prefs.fs+'px');
 me.nodm=$('nodm').checked;var up={nodm:me.nodm};if(me.vip){me.nc=$('nc').value;me.bg=$('bgc').value;up.nc=me.nc;up.bg=me.bg}db.ref('users/'+me.uid).update(up);_ss()};
function mediaLink(x,rb){var m=x.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);if(!m)return;var id=m[1],c=document.createElement('div');c.className='yt';var im=document.createElement('img');im.loading='lazy';im.src='https://i.ytimg.com/vi/'+id+'/mqdefault.jpg';var pl=document.createElement('b');pl.textContent='▶';c.appendChild(im);c.appendChild(pl);c.onclick=function(){c.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1" allow="autoplay;encrypted-media" allowfullscreen></iframe>'};rb.appendChild(c)}
var RADIOS=C.radios||[['إذاعة القرآن - مشاري العفاسي','https://backup.qurango.net/radio/mishary_alafasi'],['إذاعة تراتيل','https://qurango.net/radio/tarateel']];
window.openRadio=function(){var o=$('radio'),l=$('radl');if(!l.children.length){RADIOS.forEach(function(r){var d=document.createElement('div');d.className='rd';d.textContent='📻 '+r[0];d.onclick=function(){var p=$('rp');p.src=r[1];p.play()};l.appendChild(d)})}o.style.display='flex'};
window.pickImg=function(){$('imgf').click()};
$('imgf').onchange=function(){var f=this.files[0];this.value='';if(!f||!me)return;var im=new Image();im.onload=function(){var s=Math.min(1,420/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);var d=c.toDataURL('image/jpeg',0.55);if(d.length>60000)return alert('الصورة كبيرة');sendMsg('',d)};im.src=URL.createObjectURL(f)};
function sheet(peer,name){var s=$('act');s.innerHTML='';var h=document.createElement('h3');h.textContent=name;s.appendChild(h);
 function b(t2,f){var x=document.createElement('button');x.textContent=t2;x.onclick=function(){s.parentNode.style.display='none';f()};s.appendChild(x)}
 b('💬 رسالة خاصة',function(){getUser(peer).then(function(u){if(bl[peer])alert('العضو دا محظور عندك');else if(u.nodm)alert('العضو دا قافل الرسائل الخاصة');else openDM(peer,name)})});
 b(fr[peer]?'✓ صديق':'➕ إضافة صديق',function(){if(fr[peer])return;if(bl[peer]){alert('العضو دا محظور عندك');return}db.ref('notif/'+peer).push({type:'fr',from:me.uid,name:me.name,ts:firebase.database.ServerValue.TIMESTAMP})});
 b(bl[peer]?'✅ إلغاء الحظر':'⛔ حظر',function(){if(bl[peer]){db.ref('blocks/'+me.uid+'/'+peer).remove();return}if(confirm('تحظر '+name+'؟ مش هيقدر يبعتلك رسائل ولا طلب صداقة.')){db.ref('blocks/'+me.uid+'/'+peer).set(name.slice(0,20));if(fr[peer]){db.ref('friends/'+me.uid+'/'+peer).remove()}if(cur.type=='dm'&&cur.id==peer)showRooms()}});
 b(ign[peer]?'🔔 إلغاء التجاهل':'🚫 تجاهل',function(){if(ign[peer])delete ign[peer];else ign[peer]=1;localStorage.ign=JSON.stringify(ign)});
 b('إغلاق',function(){});s.parentNode.style.display='flex'}
window.openNotif=function(){var l=$('nl');l.innerHTML='';var ks=Object.keys(nf).reverse();if(!ks.length)l.textContent='مفيش إشعارات';ks.forEach(function(k){var v=nf[k],d=document.createElement('div');d.className='rd';if(v.type=='fr'){d.appendChild(t('👤 '+v.name+' بعتلك طلب صداقة '));var y=document.createElement('button');y.textContent='قبول';y.onclick=function(){db.ref('friends/'+me.uid+'/'+v.from).set(v.name);db.ref('friends/'+v.from+'/'+me.uid).set(me.name);db.ref('notif/'+me.uid+'/'+k).remove();d.remove()};d.appendChild(y)}else d.textContent=v.text||'';l.appendChild(d);if(!v.seen)db.ref('notif/'+me.uid+'/'+k+'/seen').set(true)});$('notif').style.display='flex'};
function drawFriends(){var l=$('frl');l.innerHTML='';Object.keys(fr).forEach(function(k){var d=document.createElement('div');d.className='room';d.textContent='👤 '+fr[k];d.onclick=function(){openDM(k,fr[k])};l.appendChild(d)})}
window.srch=function(q){q=q.trim();document.querySelectorAll('#ulist .u').forEach(function(e){e.style.display=!q||e.textContent.indexOf(q)>-1?'':'none'})};

function ov2(id,title,fill){var l=$('pl');l.innerHTML='<h3>'+title+'</h3>';fill(l);$('pw').style.display='flex'}
window.openChats=function(){ov2('c','💬 رسائلي الخاصة',function(l){var ks=Object.keys(inb).filter(function(k){return !bl[k]}).sort(function(x,y){return inb[y].ts-inb[x].ts});if(!ks.length)l.appendChild(t('مفيش محادثات لسه. دوس على اسم أي عضو واختار رسالة خاصة.'));ks.forEach(function(k){var d=document.createElement('div');d.className='rd';d.appendChild(av(k,inb[k].name));d.appendChild(t(' '+inb[k].name));if(unread[k]){var n=document.createElement('b');n.textContent=' ●';n.style.color='#ff5252';d.appendChild(n)}d.onclick=function(){$('pw').style.display='none';openDM(k,inb[k].name)};l.appendChild(d)})})};
window.openFriends=function(){ov2('f','👥 الأصدقاء وطلبات الصداقة',function(l){var h=document.createElement('h4');h.textContent='طلبات الصداقة';l.appendChild(h);var any=0;Object.keys(nf).forEach(function(k){var v=nf[k];if(v.type!='fr')return;any=1;var d=document.createElement('div');d.className='rd';d.appendChild(av(v.from,v.name));d.appendChild(t(' '+v.name+' '));var y=document.createElement('button');y.textContent='✓ قبول';y.onclick=function(){db.ref('friends/'+me.uid+'/'+v.from).set(v.name);db.ref('friends/'+v.from+'/'+me.uid).set(me.name);db.ref('notif/'+me.uid+'/'+k).remove();d.remove()};var n=document.createElement('button');n.textContent='✕ رفض';n.style.background='#8a2a2a';n.onclick=function(){db.ref('notif/'+me.uid+'/'+k).remove();d.remove()};d.appendChild(y);d.appendChild(n);l.appendChild(d)});if(!any)l.appendChild(t('مفيش طلبات جديدة'));var h2=document.createElement('h4');h2.textContent='أصدقائي';l.appendChild(h2);var f=Object.keys(fr);if(!f.length)l.appendChild(t('لسه مفيش أصدقاء'));f.forEach(function(k){var d=document.createElement('div');d.className='rd';d.appendChild(av(k,fr[k]));d.appendChild(t(' '+fr[k]));d.onclick=function(){$('pw').style.display='none';openDM(k,fr[k])};l.appendChild(d)})})};
function drawBlocks(){var l=$('bll');l.innerHTML='';var k=Object.keys(bl);if(!k.length)l.appendChild(t('مفيش حد محظور'));k.forEach(function(u){var d=document.createElement('div');d.className='rd';d.appendChild(t('⛔ '+bl[u]+' '));var b=document.createElement('button');b.textContent='إلغاء الحظر';b.onclick=function(){db.ref('blocks/'+me.uid+'/'+u).remove()};d.appendChild(b);l.appendChild(d)})}
window.openBlocks=function(){drawBlocks();$('blw').style.display='flex'};
window.changePhoto=function(){$('pf').click()};
$('pf').onchange=function(){var f=this.files[0];this.value='';if(!f||!me)return;var im=new Image();im.onload=function(){var s=96/Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=96;var w=im.width*s,h=im.height*s;c.getContext('2d').drawImage(im,(96-w)/2,(96-h)/2,w,h);var d=c.toDataURL('image/jpeg',0.6);me.full=d;if(me.hidden){db.ref('private/'+me.uid+'/photo').set(d)}else{me.photo=d;db.ref('users/'+me.uid).update({photo:d})}$('myph').src=d;$('myph').style.display='inline-block'};im.src=URL.createObjectURL(f)};
var EM='😀😂😍🥰😎🤔😢😡👍👏🙏🔥❤️💔🎉🌹😘😜🤣😅😴🙄😇🤝👋💪✨⭐🌙☕🍕⚽🎵'.match(/\p{Extended_Pictographic}(\uFE0F)?/gu);
var ep=$('ep');EM.forEach(function(e){var b=document.createElement('span');b.textContent=e;b.onclick=function(){$('txt').value+=e;$('txt').focus()};ep.appendChild(b)});
$('eb').onclick=function(){ep.classList.toggle('show')};
var last=0;function sendMsg(x,img){x=clean(x).slice(0,500);if((!x&&!img)||!me||Date.now()-last<1500)return;last=Date.now();ep.classList.remove('show');
 var ts=firebase.database.ServerValue.TIMESTAMP,u={};u['rate/'+me.uid]=ts;
 if(cur.type=='room'){var p='rooms/'+cur.id+'/messages',m={uid:me.uid,name:me.name,text:x,ts:ts};if(img)m.img=img;u[p+'/'+db.ref(p).push().key]=m}
 else if(cur.type=='dm'){var peer=cur.id,p2='dms/'+pair(me.uid,peer),m2={from:me.uid,text:x,ts:ts};if(img)m2.img=img;u[p2+'/'+db.ref(p2).push().key]=m2;
  u['inbox/'+me.uid+'/'+peer]={name:cur.name,ts:ts};u['inbox/'+peer+'/'+me.uid]={name:me.name,ts:ts}}else return;
 db.ref().update(u).catch(function(){alert('مش قادر تبعت دلوقتي: استنى ثانية أو ممكن العضو حاظرك')})}
$('f').onsubmit=function(e){e.preventDefault();var x=$('txt').value;if(!clean(x))return;$('txt').value='';sendMsg(x)};
})();

/*SKIPGATE*/try{document.getElementById('s1').style.display='none';var s2=document.getElementById('s2');s2.style.display='block';var ok=s2.querySelector('.ok');if(ok)ok.style.display='none';var h=s2.querySelector('h3');if(h)h.textContent='سجّل دخولك';mkCap()}catch(_){}
