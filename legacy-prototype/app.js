(function(){
var P={moon:'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',type:'M3 19 8 6l5 13M4.8 15h6.4M15 19l2.5-6.5L20 19M16 17h3',cr:'m9 6 6 6-6 6',cl:'m15 6-6 6 6 6',book:'M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z',copy:'M9 9h11v11H9zM5 15H4V4h11v1',eye:'M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4 9.5 6a14 14 0 0 1-2.5 3.2M6.6 6.7C4.4 8.1 2.9 10.2 2.5 12c1 2 4.5 6 9.5 6 1.5 0 2.8-.3 4-.8M9.9 9.9a3 3 0 0 0 4.2 4.2',bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',check:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM8 12l3 3 5-6',pencil:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',cap:'M22 10 12 5 2 10l10 5zM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 10v6',globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18',msg:'M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z',scale:'M12 3v18M5 7h14M5 7l-3 8a3 3 0 0 0 6 0zM19 7l-3 8a3 3 0 0 0 6 0zM8 21h8'};
var s='<svg width="0" height="0" style="position:absolute" aria-hidden="true">';
for(var k in P)s+='<symbol id="i-'+k+'" viewBox="0 0 24 24"><path d="'+P[k]+'"/></symbol>';
s+='<symbol id="i-oct" viewBox="0 0 18 18"><rect x="3" y="3" width="12" height="12"/><rect x="3" y="3" width="12" height="12" transform="rotate(45 9 9)"/></symbol></svg>';
document.body.insertAdjacentHTML('afterbegin',s);
var h=document.documentElement,T=['light','dark','sepia'];
function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
document.querySelectorAll('[data-theme-toggle]').forEach(function(b){b.onclick=function(){
var t=T[(T.indexOf(h.dataset.theme)+1)%3];function ap(){h.dataset.theme=t;store('ms:theme',t)}
if(!document.startViewTransition||RM){ap();return}
var r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,q=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
h.classList.add('tt');var v=document.startViewTransition(ap);
v.ready.then(function(){h.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+q+'px at '+x+'px '+y+'px)']},{duration:650,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'})});
v.finished.then(function(){h.classList.remove('tt')})}});
document.querySelectorAll('[data-size-toggle]').forEach(function(b){b.onclick=function(){var n=(+h.dataset.size||2)%4+1;h.dataset.size=n;store('ms:size',n)}});
var $=function(i){return document.getElementById(i)};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.215,.61,.355,1)';
function ms(x){return RM?0:x}
function fx(el,a,b,o){return el.animate([a,b],Object.assign({easing:E},o))}
/* beranda: panggung langkah */
var D=[['Iftitah','3 versi bacaan','Doa pembuka setelah takbiratul ihram. Pilih salah satu dari tiga versi yang sahih.','اللهُ أَكْبَرُ كَبِيرًا','Allāhu akbar kabīrā','Allah Maha Besar dengan sebesar-besarnya.'],
['Al-Fatihah','7 ayat','Dibaca di setiap rakaat. Tujuh ayat dengan makna masing-masing.','الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ','Al-ḥamdu lillāhi rabbil ʿālamīn','Segala puji bagi Allah, Tuhan semesta alam.'],
['Surat pendek','Al-Ikhlas','Surat pendek setelah Al-Fatihah pada dua rakaat pertama.','قُلْ هُوَ اللَّهُ أَحَدٌ','Qul huwallāhu aḥad','Katakanlah, Dialah Allah Yang Maha Esa.'],
['Ruku’','2 versi','Dengan atau tanpa “wa bihamdih”.','سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ','Subḥāna rabbiyal ʿaẓīmi wa biḥamdih','Maha Suci Tuhanku Yang Maha Agung, dan dengan memuji-Nya.'],
['I’tidal','2 versi','Dibaca saat bangkit dari ruku’. Ada bacaan ringkas dan panjang.','سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ','Samiʿallāhu liman ḥamidah','Allah mendengar orang yang memuji-Nya.'],
['Sujud','1 bacaan','Posisi terdekat antara hamba dan Tuhannya; perbanyak doa.','سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ','Subḥāna rabbiyal aʿlā wa biḥamdih','Maha Suci Tuhanku Yang Maha Tinggi, dan dengan memuji-Nya.'],
['Duduk antara dua sujud','2 versi','Tersedia versi lengkap yang memohon ampunan, rahmat, dan hidayah.','رَبِّ اغْفِرْ لِي','Rabbighfir lī','Ya Tuhanku, ampunilah aku.'],
['Tasyahud','Awal dan akhir','Dibaca saat duduk tasyahud awal dan akhir.','التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ','At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt','Segala penghormatan, sholawat, dan kebaikan hanya milik Allah.'],
['Sholawat','Ibrahimiyyah','Sholawat pada tasyahud akhir.','اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ','Allāhumma ṣalli ʿalā Muḥammad wa ʿalā āli Muḥammad','Ya Allah, limpahkanlah sholawat kepada Muhammad dan keluarga Muhammad.'],
['Doa sebelum salam','2 doa','Doa perlindungan, dilanjutkan doa sapu jagat.','اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ','Allāhumma innī aʿūdzu bika min ʿadzābi jahannam','Ya Allah, aku berlindung kepada-Mu dari azab Jahannam.'],
['Salam','Akhir sholat','Dua kali, ke kanan lalu ke kiri.','السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ','As-salāmu ʿalaykum wa raḥmatullāh','Semoga keselamatan dan rahmat Allah tercurah kepada kalian.']];
var L=document.querySelectorAll('.alur a[data-i]');
var cs=0;function set(i){var d=D[i];$('st-n').textContent='Langkah '+(i+1)+' dari 11';$('st-t').textContent=d[0];$('st-s').textContent=d[1];$('st-d').textContent=d[2];$('st-a').textContent=d[3];$('st-l').textContent=d[4];$('st-r').textContent=d[5];L.forEach(function(a,j){a.parentNode.classList.toggle('on',j===i)});$('stage').querySelector('.btn').href='bacaan.html?langkah='+(i+1);
if(i!==cs){var n=L[i].querySelector('.no');fx(n,{transform:'scale(.8)'},{transform:'scale(1.18)'},{duration:ms(210),easing:'ease-out'}).onfinish=function(){fx(n,{transform:'scale(1.18)'},{transform:'scale(1)'},{duration:ms(220),easing:'cubic-bezier(.34,1.56,.64,1)'})};
[].forEach.call(document.querySelectorAll('.st-l>div:first-child,.st-r'),function(e){fx(e,{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'},{duration:ms(260)})})}cs=i}
L.forEach(function(a){a.addEventListener('click',function(e){if(!matchMedia('(min-width:1024px)').matches)return;e.preventDefault();set(+a.dataset.i)})});
/* bacaan: ayat Al-Fatihah */
var A=[['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','Bismillāhir raḥmānir raḥīm.','Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.','Kita memulai segalanya dengan menyebut nama Allah, memohon pertolongan dan keberkahan-Nya. Ar-Rahman menunjukkan kasih sayang yang luas bagi seluruh makhluk di dunia, Ar-Rahim kasih sayang khusus bagi orang beriman.','Mazhab Syafi’i menghitung basmalah sebagai ayat pertama Al-Fatihah, sehingga penomoran ayat bisa berbeda antar mushaf.'],
['الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ','Al-ḥamdu lillāhi rabbil ʿālamīn.','Segala puji bagi Allah, Tuhan semesta alam.','Al-hamd adalah pujian yang disertai cinta dan pengagungan. Semua pujian pada hakikatnya kembali kepada Allah, sumber segala nikmat. Rabb berarti Pencipta, Pemilik, Pengatur, dan Pemelihara.',''],
['الرَّحْمَٰنِ الرَّحِيمِ','Ar-raḥmānir raḥīm.','Maha Pengasih lagi Maha Penyayang.','Setelah menyebut Allah sebagai Tuhan semesta alam yang Maha Kuasa, ayat ini mengingatkan bahwa kekuasaan-Nya dibarengi kasih sayang. Pengulangan sifat ini menumbuhkan harapan dan rasa dekat kepada-Nya.',''],
['مَالِكِ يَوْمِ الدِّينِ','Māliki yawmid dīn.','Penguasa hari pembalasan.','Yaumud din adalah hari kiamat, saat setiap amal dihisab dan dibalas. Ayat ini menyeimbangkan harapan dengan rasa takut dan tanggung jawab.','Ada dua qiraat yang sahih: Māliki (Pemilik) dan Maliki (Raja).'],
['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','Iyyāka naʿbudu wa iyyāka nastaʿīn.','Hanya kepada Engkaulah kami menyembah, dan hanya kepada Engkaulah kami memohon pertolongan.','Titik balik Al-Fatihah. Sampai ayat 4 kita memuji Allah, di sini kita berbicara langsung kepada-Nya. Susunan “hanya Engkau” berarti pengkhususan: ibadah dan permohonan pertolongan hanya untuk Allah.',''],
['اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','Ihdinaṣ ṣirāṭal mustaqīm.','Tunjukilah kami jalan yang lurus.','Yang diminta bukan harta atau jabatan, melainkan hidayah, kebutuhan terbesar manusia. Kata “kami” menunjukkan doa ini bersifat kolektif.',''],
['صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ','Ṣirāṭal ladzīna anʿamta ʿalaihim, ghairil maghḍūbi ʿalaihim wa laḍ ḍāllīn.','(Yaitu) jalan orang-orang yang telah Engkau beri nikmat, bukan jalan mereka yang dimurkai, dan bukan pula jalan mereka yang sesat.','Ayat ini menjelaskan seperti apa jalan yang lurus itu, lalu memohon dijauhkan dari dua penyimpangan: ilmu tanpa amal dan amal tanpa ilmu.','']];
if($('ar')){
var MK=['Pembukaan ini berisi takbir, tahmid, dan tasbih: mengagungkan, memuji, dan menyucikan Allah sepanjang hari, dari pagi sampai petang.','','Al-Ikhlas menegaskan tauhid secara ringkas. Ash-Shamad berarti tempat semua makhluk bergantung, sedangkan Dia tidak bergantung pada siapa pun.','Ruku’ adalah posisi merendahkan diri: tubuh membungkuk dan lisan mengakui bahwa hanya Allah yang Maha Agung.','Kita bangkit dari ruku’ dengan penuh syukur karena Allah mendengar dan menerima pujian kita.','Kepala, bagian tubuh yang paling mulia, diletakkan di tempat paling rendah, sementara lisan menyebut Allah Yang Maha Tinggi.','Doa yang lengkap: ampunan, rahmat, perbaikan keadaan, kemuliaan, rezeki, hidayah, kesehatan, dan maaf.','Berisi pengagungan kepada Allah, salam kepada Nabi dan hamba-hamba yang saleh, lalu dua kalimat syahadat.','Doa memuliakan Nabi dan keluarganya, sebagaimana Allah memuliakan Ibrahim dan keluarganya.','Memohon perlindungan dari azab Jahannam, azab kubur, fitnah kehidupan dan kematian, serta fitnah Dajjal.','Salam menutup sholat dengan doa keselamatan bagi sesama, setelah berdialog dengan Allah.'];
var NT={4:'Makmum cukup membaca “Rabbanā lakal ḥamd”.',8:'Sholawat pada tasyahud akhir termasuk rukun menurut mazhab Syafi’i, sedangkan sebagian mazhab lain menghukuminya sunnah.'};
var st=Math.max(0,Math.min(10,(parseInt(new URLSearchParams(location.search).get('langkah'))||2)-1)),cur=4;
var CH=$('chips'),B=[].slice.call(CH.querySelectorAll('button')),pill=document.createElement('i');pill.className='pill';CH.insertBefore(pill,CH.firstChild);
var RL=[].slice.call(document.querySelectorAll('.rail a')),SG=[].slice.call(document.querySelectorAll('.seg i'));
function mvp(){var b=B[cur];pill.style.width=b.offsetWidth+'px';pill.style.transform='translate('+b.offsetLeft+'px,'+b.offsetTop+'px)'}
function bg(){return st===1?A[cur]:[D[st][3],D[st][4],D[st][5],MK[st],NT[st]||'']}
function blurs(){$('lat').classList.toggle('blur',$('swl').checked);$('arti').classList.toggle('blur',$('swa').checked)}
function fill(){var a=bg(),f=st===1;$('ar').textContent=a[0];$('lat').textContent=a[1];$('arti').textContent=a[2];$('makna').textContent=a[3];$('tag').textContent=f?'Ayat '+(cur+1)+' dari 7':D[st][1];$('fq').hidden=!a[4];$('fqt').textContent=a[4];
CH.style.display=f?'':'none';var qs=f?'QS. Al-Fatihah: '+(cur+1):(st===2?'QS. Al-Ikhlas: 1':'');$('ref').style.display=qs?'':'none';if(qs)$('ref').lastChild.textContent=qs;
$('rj').textContent=f?'Al-Qur’an surah Al-Fatihah, terjemahan Kemenag.':(st===2?'Al-Qur’an surah Al-Ikhlas.':'Rujukan akan dicantumkan setelah verifikasi sumber.');
B.forEach(function(b,i){b.setAttribute('aria-pressed',i===cur)});$('lat').classList.remove('blur');$('arti').classList.remove('blur');if(f)mvp();blurs()}
function meta(){var d=D[st];$('h1').textContent=d[0];$('sub').textContent=st===1?'Pembukaan, dibaca di setiap rakaat.':d[2];$('stp').textContent='Langkah '+(st+1)+' dari 11: '+d[0];document.title=d[0]+': makna bacaan sholat';
SG.forEach(function(e,i){e.classList.toggle('on',i<=st)});RL.forEach(function(a,i){a.href='bacaan.html?langkah='+(i+1);if(i===st)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')});
$('prev').style.visibility=st?'':'hidden';$('pb').textContent=st?D[st-1][0]:'';
if(st<10){$('ns').textContent='Berikutnya';$('nb').textContent=D[st+1][0];$('next').href='bacaan.html?langkah='+(st+2)}else{$('ns').textContent='Selesai';$('nb').textContent='Kembali ke daftar isi';$('next').href='index.html#alur'}}
function goTo(n,d){if(n===st||n<0||n>10)return;d=d||(n>st?1:-1);var pg=$('pg'),o=fx(pg,{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-d*24)+'px)'},{duration:ms(140),easing:'ease-in',fill:'forwards'});
o.onfinish=function(){st=n;cur=n===1?0:cur;meta();fill();try{history.replaceState(null,'','?langkah='+(st+1))}catch(e){}o.cancel();fx(pg,{opacity:0,transform:'translateX('+(d*28)+'px)'},{opacity:1,transform:'none'},{duration:ms(260)})}}
B.forEach(function(b,i){b.onclick=function(){cur=i;fill();['ar','lat','arti','makna'].forEach(function(id){fx($(id),{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'},{duration:ms(240)})})}});
RL.forEach(function(a,i){a.onclick=function(e){e.preventDefault();goTo(i)}});
$('prev').onclick=function(e){e.preventDefault();goTo(st-1,-1)};$('next').onclick=function(e){if(st<10){e.preventDefault();goTo(st+1,1)}};
['swl','swa'].forEach(function(id){$(id).onchange=blurs});
['lat','arti'].forEach(function(id){$(id).onclick=function(){this.classList.remove('blur')}});
$('hide').onclick=function(){var v=!($('swl').checked&&$('swa').checked);$('swl').checked=$('swa').checked=v;blurs()};
$('copy').onclick=function(){var a=bg(),t=a[0]+'\n'+a[1]+'\n'+a[2],b=this;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.resolve()).catch(function(){}).then(function(){b.classList.add('ok');b.setAttribute('aria-label','Tersalin');clearTimeout(b.t);b.t=setTimeout(function(){b.classList.remove('ok');b.setAttribute('aria-label','Salin teks')},1500)})};
meta();fill()}
/* animasi umum */
var hp=document.querySelector('.hero .ar');if(hp){hp.innerHTML=hp.textContent.trim().split(/\s+/).map(function(w){return '<span style="display:inline-block">'+w+'</span>'}).join(' ');[].forEach.call(hp.children,function(w,i){fx(w,{opacity:0,filter:'blur(6px)',transform:'translateY(10px)'},{opacity:1,filter:'blur(0)',transform:'none'},{duration:ms(600),delay:ms(i*160),fill:'backwards'})})}
function reveal(el,line,horiz){if(!el||!window.IntersectionObserver)return;[].forEach.call(el.children,function(c){c.style.opacity=0});var io=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;io.disconnect();if(line)el.animate([{transform:horiz?'scaleX(0)':'scaleY(0)'},{transform:'none'}],{duration:ms(700),easing:E,fill:'backwards',pseudoElement:'::before'});[].forEach.call(el.children,function(c,i){fx(c,{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'},{duration:ms(380),delay:ms(i*90),fill:'both'})})},{threshold:.2});io.observe(el)}
reveal(document.querySelector('.alur'),1,matchMedia('(min-width:1024px)').matches);reveal(document.querySelector('.pipe'),1,1);reveal(document.querySelector('.syms'),0,0);
(function(){var f=document.querySelector('.foot');if(!f)return;var STAR='M0-6 1.6-1.6 6 0 1.6 1.6 0 6-1.6 1.6-6 0-1.6-1.6z';
function mk(cls,vb,al,mx,my,mr,P){var s='<svg class="sky2 '+cls+'" viewBox="'+vb+'" preserveAspectRatio="'+al+'" aria-hidden="true"><circle class="mn" cx="'+mx+'" cy="'+my+'" r="'+mr+'" fill="#EAD9AE"/><circle cx="'+(mx+mr*.5)+'" cy="'+(my-mr*.4)+'" r="'+mr*.9+'" fill="#0F3A2E"/>';
P.forEach(function(p,i){s+='<path class="s" transform="translate('+p[0]+' '+p[1]+') scale('+p[2]+')" d="'+STAR+'" fill="#EAD9AE" style="--d:'+(3+i%4)+'s;animation-delay:-'+(i*.8)+'s"/>'});return s+'</svg>'}
f.insertAdjacentHTML('afterbegin',mk('sk-m','0 0 390 420','xMidYMax slice',322,52,20,[[262,34,.8],[362,108,.8],[292,92,.6],[50,376,1],[118,350,.7],[190,392,1.1],[250,360,.6],[318,396,.9],[362,350,.7],[24,350,.6]])+mk('sk-d','0 0 1280 420','xMaxYMax slice',1040,110,34,[[780,60,1.2],[900,150,1],[1130,70,1.1],[1190,200,1.3],[980,270,1],[1090,340,.8],[840,330,1.1],[1230,330,.9],[700,200,.8],[1000,40,.7],[760,380,.9],[1160,140,.8],[940,220,.7],[1250,60,.9]]));
var b=document.createElement('button');b.className='pzb';b.textContent='Jeda bintang';b.setAttribute('aria-pressed','false');b.onclick=function(){var p=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',p);b.textContent=p?'Lanjutkan bintang':'Jeda bintang';f.classList.toggle('pz',p)};f.appendChild(b)})();
})();
