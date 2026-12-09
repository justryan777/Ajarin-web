const subjects=[
 {name:'IPAS',icon:'🌱',desc:'Tumbuhan, energi, gaya, dan alam.',lesson:'IPAS mempelajari alam dan kehidupan di sekitar kita. Contohnya: bagian tumbuhan, gaya, energi, sumber energi, wujud zat, dan magnet. Tumbuhan memiliki akar, batang, daun, bunga, buah, dan biji. Energi dapat berubah bentuk, misalnya energi listrik menjadi cahaya pada lampu.'},
 {name:'Matematika',icon:'➗',desc:'Angka, operasi hitung, dan logika.',lesson:'Matematika membantu kita memahami angka dan pola. Contoh: 24 ÷ 6 = 4 karena 6 × 4 = 24. Untuk menyelesaikan soal cerita, baca informasi yang diketahui, tentukan operasi hitung, lalu periksa hasilnya.'},
 {name:'Bahasa Indonesia',icon:'📖',desc:'Membaca, menulis, dan memahami teks.',lesson:'Bahasa Indonesia melatih kemampuan membaca, berbicara, dan menulis. Ide pokok adalah gagasan utama dalam paragraf. Kalimat utama biasanya memuat ide pokok, sedangkan kalimat penjelas memberikan rincian.'},
 {name:'PPKn',icon:'🇮🇩',desc:'Pancasila, aturan, dan kewarganegaraan.',lesson:'PPKn mengajarkan hak, kewajiban, aturan, dan hidup bersama. Contoh sikap sesuai Pancasila adalah menghargai teman, bermusyawarah, membantu sesama, dan menjaga persatuan.'},
 {name:'Agama',icon:'🤲',desc:'Belajar nilai kebaikan dan akhlak.',lesson:'Pelajaran agama membantu kita memahami nilai kebaikan, kejujuran, tanggung jawab, rasa syukur, dan menghormati orang lain. Terapkan nilai tersebut dalam kehidupan sehari-hari.'},
 {name:'Bahasa Inggris',icon:'🔤',desc:'Kosakata dan percakapan sederhana.',lesson:'Bahasa Inggris dasar: hello berarti halo, thank you berarti terima kasih, please berarti silakan/tolong, dan good morning berarti selamat pagi. Latih kosakata dengan membuat kalimat sederhana.'}
];
const questions=[
 {s:'IPAS',q:'Bagian tumbuhan yang menyerap air dari tanah adalah...',a:['Daun','Akar','Bunga','Buah'],c:1},
 {s:'IPAS',q:'Lampu mengubah energi listrik menjadi energi...',a:['Cahaya','Bunyi saja','Gerak saja','Kimia'],c:0},
 {s:'IPAS',q:'Benda yang dapat ditarik magnet adalah...',a:['Kayu','Kertas','Besi','Plastik'],c:2},
 {s:'Matematika',q:'12 × 3 = ...',a:['24','36','32','42'],c:1},
 {s:'Matematika',q:'45 ÷ 5 = ...',a:['8','9','10','11'],c:1},
 {s:'Matematika',q:'Keliling persegi dengan sisi 4 cm adalah...',a:['8 cm','12 cm','16 cm','20 cm'],c:2},
 {s:'Bahasa Indonesia',q:'Gagasan utama paragraf disebut...',a:['Ide pokok','Tanda baca','Tokoh','Latar'],c:0},
 {s:'PPKn',q:'Lambang negara Indonesia adalah...',a:['Garuda Pancasila','Harimau','Komodo','Merpati'],c:0},
 {s:'Agama',q:'Berkata sesuai kenyataan merupakan sikap...',a:['Malas','Jujur','Sombong','Iri'],c:1},
 {s:'Bahasa Inggris',q:'Arti “Thank you” adalah...',a:['Selamat pagi','Sampai jumpa','Terima kasih','Maaf'],c:2}
];
const $=id=>document.getElementById(id);
let coins=Number(localStorage.getItem('ajarinCoins')||0),done=Number(localStorage.getItem('ajarinDone')||0);
function updateStats(){$('coinCount').textContent=coins;$('quizCount').textContent=done}
function showPage(id){['homePage','quizPage','shifuPage'].forEach(x=>$(x).classList.toggle('hidden',x!==id))}
function renderSubjects(){$('subjects').innerHTML=subjects.map((s,i)=>`<button class="subject" data-index="${i}"><span>${s.icon}</span><h3>${s.name}</h3><p>${s.desc}</p></button>`).join('');$('quizSubject').innerHTML=subjects.map(s=>`<option>${s.name}</option>`).join('')}
renderSubjects();updateStats();
$('subjects').addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(!b)return;const s=subjects[+b.dataset.index];$('lessonTitle').textContent=s.icon+' '+s.name;$('lessonText').textContent=s.lesson;$('lessonPanel').classList.remove('hidden');$('lessonPanel').scrollIntoView({behavior:'smooth',block:'start'})});
$('closeLesson').onclick=()=>$('lessonPanel').classList.add('hidden');
$('startQuizBtn').onclick=()=>{showPage('quizPage');$('quizArea').classList.add('hidden');$('beginQuiz').classList.remove('hidden')};
document.querySelectorAll('.backBtn').forEach(b=>b.onclick=()=>showPage('homePage'));
$('beginQuiz').onclick=()=>{const s=$('quizSubject').value,n=Number($('questionCount').value);let qs=questions.filter(q=>q.s===s);if(qs.length<n)qs=qs.concat(questions.filter(q=>q.s!==s));qs=qs.slice(0,n);$('quizArea').classList.remove('hidden');$('beginQuiz').classList.add('hidden');$('quizArea').innerHTML=qs.map((q,i)=>`<div class="question"><b>${i+1}. ${q.q}</b>${q.a.map((a,j)=>`<label class="answer"><input type="radio" name="q${i}" value="${j}" style="width:auto;margin:0 7px 0 0">${a}</label>`).join('')}</div>`).join('')+'<button id="submitQuiz" class="primary">Periksa jawaban</button><p id="quizResult"></p>'; $('submitQuiz').onclick=()=>{let score=0;qs.forEach((q,i)=>{const a=document.querySelector(`input[name="q${i}"]:checked`);if(a&&Number(a.value)===q.c)score++});const reward=score*5;coins+=reward;done++;localStorage.setItem('ajarinCoins',coins);localStorage.setItem('ajarinDone',done);updateStats();$('quizResult').textContent=`Nilai kamu ${score}/${qs.length}. Kamu mendapat ${reward} Coin!`; $('submitQuiz').disabled=true}}
$('openShifuBtn').onclick=()=>showPage('shifuPage');
function addBubble(text,who){const d=document.createElement('div');d.className='bubble '+who;d.textContent=text;$('chatMessages').appendChild(d);$('chatMessages').scrollTop=$('chatMessages').scrollHeight}
function localAnswer(q,subject){const t=q.toLowerCase();if(t.includes('akar'))return 'Akar berfungsi menyerap air dan mineral dari tanah serta membantu tumbuhan berdiri kokoh.';if(t.includes('energi'))return 'Energi adalah kemampuan untuk melakukan kerja. Contohnya energi panas, cahaya, listrik, bunyi, dan gerak.';if(t.includes('magnet'))return 'Magnet menarik benda tertentu, terutama bahan seperti besi dan baja.';if(t.includes('ide pokok'))return 'Ide pokok adalah gagasan utama yang dibahas dalam sebuah paragraf.';if(t.includes('pancasila'))return 'Pancasila adalah dasar negara Indonesia yang terdiri dari lima sila.';if(t.includes('hello')||t.includes('bahasa inggris'))return 'Hello artinya halo. Contoh: “Hello, how are you?” artinya “Halo, apa kabar?”';if(/[0-9]/.test(t)&&/[+*/÷x-]/.test(t))return 'Coba tulis soalnya dengan jelas. Aku bisa bantu menjelaskan langkah hitungnya.';return `Untuk pelajaran ${subject}, coba pecah pertanyaanmu menjadi bagian kecil. Aku belum terhubung ke model AI online, jadi jawabanku saat ini masih terbatas. Kamu bisa buka materi pelajaran di halaman utama untuk belajar dasar-dasarnya.`}
$('chatForm').onsubmit=e=>{e.preventDefault();const q=$('chatInput').value.trim();if(!q)return;addBubble(q,'user');$('chatInput').value='';setTimeout(()=>addBubble(localAnswer(q,$('shifuSubject').value),'bot'),250)};
$('accountBtn').onclick=()=>{$('accountDialog').showModal()};
$('settingsBtn').onclick=()=>{$('settingsDialog').showModal()};
$('saveName').onclick=()=>{const n=$('nameInput').value.trim();if(n)localStorage.setItem('ajarinName',n)};
$('nameInput').value=localStorage.getItem('ajarinName')||'';
$('themeSelect').value=localStorage.getItem('ajarinTheme')||'light';document.body.classList.toggle('dark',$('themeSelect').value==='dark');
$('themeSelect').onchange=()=>{const v=$('themeSelect').value;document.body.classList.toggle('dark',v==='dark');localStorage.setItem('ajarinTheme',v)};
