"use strict";

/* =========================================================
   KONFIGURASI — edit bagian ini saja
   Kosongkan ("") jika belum ada; tombol akan nonaktif otomatis.
   ========================================================= */
const CONFIG = {
  contacts: {
    instagram: "https://instagram.com/rakakelvino57", // contoh format: https://instagram.com/username
    linkedin: "",  // contoh format: https://www.linkedin.com/in/username
    whatsapp: "6282313406420",  // nomor internasional tanpa + atau 0 di depan, mis. 628xxxxxxxxxx
    email: "rakakelvino57@gmail.com"      // alamat Gmail kamu
  },
  // 9 slot proyek. img = foto (taruh di folder img/), kosongkan "" jika belum ada.
  // Slot tanpa name tampil sebagai "Proyek Baru" (placeholder). Klik kartu membuka halaman detail.
  // Isi per proyek: name, cat, desc (teks atau kunci terjemahan), tech: [], img, url (link demo), repo (link kode, opsional).
  projects: [
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" },
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" },
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" },
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" },
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" },
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" },
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" },
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" },
    { name: "", desc: "pe", cat: "ce", tech: [], url: "", img: "" }
  ],
  // 6 foto prestasi (ukuran 1475x1041 px). Taruh file di folder img/.
  // key = kata 1 kata yang ikut diterjemahkan (w1-w6). Atau isi word: "Teks" untuk kata sendiri.
  achievements: [
    { img: "https://plain-apac-prod-public.komododecks.com/202611/30/yM0bPBtH4G9PPPVVlqBs/image.jpg", key: "w1" },
    { img: "https://plain-apac-prod-public.komododecks.com/202611/30/jfznfCoqcMAbgqwRYuVn/image.jpg", key: "w2" },
    { img: "https://plain-apac-prod-public.komododecks.com/202612/01/PoJOr4fMzdWCrhV6khrq/image.jpg", key: "w3" },
    { img: "https://plain-apac-prod-public.komododecks.com/202612/01/UJdSXONRCDndPdIaCN1E/image.jpg", key: "w4" },
    { img: "https://plain-apac-prod-public.komododecks.com/202612/01/xEzj5z3aXX3o8bjUZs1W/image.jpg", key: "w5" },
    { img: "https://plain-apac-prod-public.komododecks.com/202612/01/czwHs8qbRlDoopHU2eDb/image.jpg", key: "w6" }
  ]
};

/* =========================================================
   TERJEMAHAN
   ========================================================= */
const I18N = {
  id: {
    "nav.home":"Beranda","nav.about":"Tentang Saya","nav.projects":"Proyek","nav.achievements":"Prestasi","nav.contact":"Kontak",
    "hero.hi":"Halo, saya","hero.desc":"Pelajar Rekayasa Perangkat Lunak yang suka membangun hal-hal berguna di web dan terus belajar teknologi baru.",
    "hero.status":"Pelajar RPL • Penggemar Teknologi","hero.cta1":"Lihat Proyek","hero.cta2":"Hubungi Saya",
    "lbl.edu":"Pendidikan","lbl.loc":"Domisili",
    "about.title":"Tentang Saya","about.p":"Saya Raka Kelvino, siswa jurusan Rekayasa Perangkat Lunak di SMK Krian 1 Sidoarjo. Saya tertarik pada teknologi dan komputer, terutama pengembangan web, dan bercita-cita bekerja di Jepang.",
    "about.major":"Jurusan","about.majorV":"Rekayasa Perangkat Lunak (RPL)","about.interest":"Minat","about.interestV":"Teknologi, Komputer, Web Development",
    "about.hobby":"Hobi","about.hobbyV":"Sepak bola","about.dream":"Cita-cita","about.dreamV":"Bekerja di Jepang","about.skills":"Keahlian Pribadi",
    "sk.ps":"Pemecahan Masalah","sk.tw":"Kerja Sama Tim","sk.cr":"Kreativitas","sk.di":"Disiplin",
    "projects.title":"Proyek","projects.sub":"Beberapa proyek yang sedang dan telah saya kerjakan.","projects.view":"Lihat Proyek","projects.nolink":"Link belum diatur",
    "p1":"Website portofolio pribadi yang responsif dengan empat bahasa.","p2":"Alat analisis pemain untuk membantu menilai pemain sepak bola.","p3":"Konsep mesin penjual otomatis pintar berbasis teknologi.",
    "c1":"Web Development","c2":"Analisis Data","c3":"Teknologi Pintar",
    "pe":"Foto dan deskripsi proyek akan ditambahkan.","ce":"Segera hadir","pe.t":"Proyek Baru",
    "ach.title":"Prestasi","ach.sub":"Perjalanan belajar dan pencapaian saya. Bagian ini akan diperbarui seiring waktu.",
    "w1":"Pengenalan HTML","w2":"Pengenalan CSS","w3":"Pengenalan JavaScript","w4":"Pengenalan Java","w5":"Pengenalan Python","w6":"Pengenalan SQL",
    "contact.title":"Kontak","contact.text":"Terbuka untuk berdiskusi, belajar bersama, dan kolaborasi. Silakan hubungi saya lewat platform di bawah.",
    "foot.rights":"Seluruh hak cipta dilindungi."
  },
  en: {
    "nav.home":"Home","nav.about":"About Me","nav.projects":"Projects","nav.achievements":"Achievements","nav.contact":"Contact",
    "hero.hi":"Hello, I'm","hero.desc":"A Software Engineering student who enjoys building useful things for the web and keeps learning new technology.",
    "hero.status":"RPL Student • Technology Enthusiast","hero.cta1":"Explore Projects","hero.cta2":"Contact Me",
    "lbl.edu":"Education","lbl.loc":"Location",
    "about.title":"About Me","about.p":"I'm Raka Kelvino, a Software Engineering student at SMK Krian 1 Sidoarjo. I'm interested in technology and computers, especially web development, and I dream of working in Japan.",
    "about.major":"Major","about.majorV":"Software Engineering (RPL)","about.interest":"Interests","about.interestV":"Technology, Computers, Web Development",
    "about.hobby":"Hobby","about.hobbyV":"Football","about.dream":"Goal","about.dreamV":"Working in Japan","about.skills":"Personal Skills",
    "sk.ps":"Problem Solving","sk.tw":"Teamwork","sk.cr":"Creativity","sk.di":"Discipline",
    "projects.title":"Projects","projects.sub":"A few projects I'm working on or have built.","projects.view":"View Project","projects.nolink":"Link not set yet",
    "p1":"A responsive personal portfolio website in four languages.","p2":"A player analysis tool that helps evaluate football players.","p3":"A concept for a smart, technology-driven vending machine.",
    "c1":"Web Development","c2":"Data Analysis","c3":"Smart Technology",
    "pe":"Photo and description will be added.","ce":"Coming soon","pe.t":"New Project",
    "ach.title":"Achievements","ach.sub":"My learning journey and milestones. This section will be updated over time.",
    "w1":"Introduction HTML","w2":"Introduction CSS","w3":"Introduction JavaScript","w4":"Introduction Java","w5":"Introduction Python","w6":"Introduction SQL",
    "contact.title":"Contact","contact.text":"Open to discussions, learning together, and collaboration. Reach me through any platform below.",
    "foot.rights":"All rights reserved."
  },
  es: {
    "nav.home":"Inicio","nav.about":"Sobre mí","nav.projects":"Proyectos","nav.achievements":"Logros","nav.contact":"Contacto",
    "hero.hi":"Hola, soy","hero.desc":"Estudiante de Ingeniería de Software que disfruta crear cosas útiles para la web y aprender nuevas tecnologías.",
    "hero.status":"Estudiante de RPL • Entusiasta de la tecnología","hero.cta1":"Explorar proyectos","hero.cta2":"Contáctame",
    "lbl.edu":"Educación","lbl.loc":"Ubicación",
    "about.title":"Sobre mí","about.p":"Soy Raka Kelvino, estudiante de Ingeniería de Software en SMK Krian 1 Sidoarjo. Me interesan la tecnología y la informática, sobre todo el desarrollo web, y sueño con trabajar en Japón.",
    "about.major":"Especialidad","about.majorV":"Ingeniería de Software (RPL)","about.interest":"Intereses","about.interestV":"Tecnología, Informática, Desarrollo web",
    "about.hobby":"Pasatiempo","about.hobbyV":"Fútbol","about.dream":"Meta","about.dreamV":"Trabajar en Japón","about.skills":"Habilidades personales",
    "sk.ps":"Resolución de problemas","sk.tw":"Trabajo en equipo","sk.cr":"Creatividad","sk.di":"Disciplina",
    "projects.title":"Proyectos","projects.sub":"Algunos proyectos en los que trabajo o he desarrollado.","projects.view":"Ver proyecto","projects.nolink":"Enlace aún no configurado",
    "p1":"Un sitio web de portafolio personal, adaptable y en cuatro idiomas.","p2":"Una herramienta de análisis para evaluar jugadores de fútbol.","p3":"Un concepto de máquina expendedora inteligente basada en tecnología.",
    "c1":"Desarrollo web","c2":"Análisis de datos","c3":"Tecnología inteligente",
    "pe":"Se agregarán la foto y la descripción.","ce":"Próximamente","pe.t":"Nuevo proyecto",
    "ach.title":"Logros","ach.sub":"Mi trayectoria de aprendizaje y mis avances. Esta sección se actualizará con el tiempo.",
    "w1":"Introducción a HTML","w2":"Introducción a CSS","w3":"Introducción a JavaScript","w4":"Introducción a Java","w5":"Introducción a Python","w6":"Introducción a SQL",
    "contact.title":"Contacto","contact.text":"Abierto a conversar, aprender juntos y colaborar. Escríbeme por cualquiera de las plataformas.",
    "foot.rights":"Todos los derechos reservados."
  },
  ja: {
    "nav.home":"ホーム","nav.about":"自己紹介","nav.projects":"プロジェクト","nav.achievements":"実績","nav.contact":"連絡先",
    "hero.hi":"こんにちは、","hero.desc":"ウェブ上で役に立つものを作ることが好きで、新しい技術を学び続けているソフトウェア工学の学生です。",
    "hero.status":"RPL専攻の学生・テクノロジー愛好家","hero.cta1":"プロジェクトを見る","hero.cta2":"連絡する",
    "lbl.edu":"学歴","lbl.loc":"居住地",
    "about.title":"自己紹介","about.p":"SMK Krian 1 Sidoarjoでソフトウェア工学を学んでいるRaka Kelvinoです。テクノロジーとコンピューター、特にウェブ開発に興味があり、将来は日本で働くことが夢です。",
    "about.major":"専攻","about.majorV":"ソフトウェア工学（RPL）","about.interest":"興味","about.interestV":"テクノロジー、コンピューター、ウェブ開発",
    "about.hobby":"趣味","about.hobbyV":"サッカー","about.dream":"目標","about.dreamV":"日本で働くこと","about.skills":"個人スキル",
    "sk.ps":"問題解決力","sk.tw":"チームワーク","sk.cr":"創造力","sk.di":"規律",
    "projects.title":"プロジェクト","projects.sub":"取り組んでいる、または制作したプロジェクトの一部です。","projects.view":"プロジェクトを見る","projects.nolink":"リンク未設定",
    "p1":"4言語に対応したレスポンシブな個人ポートフォリオサイトです。","p2":"サッカー選手の評価を助ける選手分析ツールです。","p3":"テクノロジーを活用したスマート自動販売機のコンセプトです。",
    "c1":"ウェブ開発","c2":"データ分析","c3":"スマートテクノロジー",
    "pe":"写真と説明は後日追加します。","ce":"近日公開","pe.t":"新しいプロジェクト",
    "ach.title":"実績","ach.sub":"これまでの学びの歩みと成果です。このセクションは随時更新します。",
    "w1":"HTML入門","w2":"CSS入門","w3":"JavaScript入門","w4":"Java入門","w5":"Python入門","w6":"SQL入門",
    "contact.title":"連絡先","contact.text":"意見交換や共同学習、コラボレーションをお待ちしています。下記のいずれかでご連絡ください。",
    "foot.rights":"無断転載を禁じます。"
  }
};
const FLAGS = { id: "🇮🇩", en: "🇬🇧", es: "🇪🇸", ja: "🇯🇵" };
const LABELS = { instagram: "Instagram", linkedin: "LinkedIn", whatsapp: "WhatsApp", email: "Gmail" };
const ICONS = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-3 5-3 5 0v3"/>',
  whatsapp: '<path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-.8-.4-1.6-1.2-2-2l.7-1-1-2z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
};

/* =========================================================
   LOGIKA
   ========================================================= */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
let lang = "id";
try { const s = localStorage.getItem("rk-lang"); if (s && I18N[s]) lang = s; } catch (e) {}
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.id[k] || k;

function contactUrl(type) {
  const v = (CONFIG.contacts[type] || "").trim();
  if (!v) return "";
  if (type === "whatsapp") return "https://wa.me/" + v.replace(/\D/g, "");
  if (type === "email") return "mailto:" + v;
  return v;
}

function build() {
  $("#projectGrid").innerHTML = CONFIG.projects.map((p, i) => {
    const url = (p.url || "").trim();
    return `<article class="proj reveal">
      <div class="proj__pv">${p.img ? `<img src="${p.img}" width="1475" height="1041" alt="${p.name}" loading="lazy" onerror="this.style.visibility='hidden'">` : ""}<span class="proj__no">${String(i + 1).padStart(2, "0")}</span>${p.img ? "" : (p.name ? `<span>${p.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</span>` : '<svg class="ph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>')}</div>
      <div class="proj__body">
        <small class="proj__cat" data-i18n="${p.cat}"></small>
        <h3 ${p.name ? "" : 'data-i18n="pe.t"'}>${p.name}</h3>
        <p data-i18n="${p.desc}"></p>
        ${p.tech.length ? `<ul class="tags">${p.tech.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}
        <a class="btn" href="#proyek-${i + 1}" data-i18n="projects.view"></a>
      </div></article>`;
  }).join("");

  // Galeri prestasi: 6 foto 1475x1041 + 1 kata
  $("#achList").innerHTML = CONFIG.achievements.map(a => `<figure class="shot reveal" tabindex="0" role="button">
    <img src="${a.img}" width="1475" height="1041" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
    <figcaption ${a.word ? "" : `data-i18n="${a.key}"`}>${a.word || ""}</figcaption></figure>`).join("");

  $("#contactGrid").innerHTML = Object.keys(LABELS).map(k => {
    const url = contactUrl(k);
    const ext = k === "email" ? "" : ' target="_blank" rel="noopener"';
    return `<a class="link reveal" ${url ? `href="${url}"${ext}` : 'aria-disabled="true"'} aria-label="${LABELS[k]}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg><b data-i18n="ct.${k}"></b></a>`;
  }).join("");
}

function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-title]").forEach(el => el.title = t(el.dataset.i18nTitle));
  $("#langFlag").textContent = FLAGS[l];
  $$("#langList li").forEach(li => li.setAttribute("aria-selected", li.dataset.lang === l));
  try { localStorage.setItem("rk-lang", l); } catch (e) {}
}

function initLang() {
  const box = $("#lang"), btn = $("#langBtn");
  const close = () => { box.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", e => {
    e.stopPropagation();
    const open = box.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  $$("#langList li").forEach(li => li.addEventListener("click", () => { applyLang(li.dataset.lang); close(); }));
  document.addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

function initNav() {
  const menu = $("#menu"), burger = $("#burger"), nav = $("#nav"), top = $("#toTop");
  const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => {
    const o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  });
  $$("a", menu).forEach(a => a.addEventListener("click", closeMenu));

  const links = $$("a", menu);
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));

  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      nav.classList.toggle("scrolled", scrollY > 20);
      top.classList.toggle("show", scrollY > 600);
      tick = false;
    });
  }, { passive: true });
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    $$(".skill", e.target).forEach(s => $("u", s).style.width = s.dataset.v + "%");
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$(".reveal").forEach(el => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  build();
  applyLang(lang);
  initLang();
  initNav();
  initReveal();
  $("#year").textContent = new Date().getFullYear();
});

/* ===== UPGRADE v2: fitur tambahan ===== */
Object.assign(I18N.id,{"hero.roles":"Pelajar RPL|Calon Web Developer|Penggemar Teknologi","about.tech":"Teknologi yang Dipakai","lbl.time":"Waktu lokal (WIB)","ct.name":"Nama kamu","ct.msg":"Tulis pesan...","ct.send":"Kirim Pesan","ct.copy":"Salin Email","ct.copied":"Email disalin","ct.noemail":"Email belum diatur","ct.instagram":"Instagram","ct.linkedin":"LinkedIn","ct.whatsapp":"WhatsApp","ct.email":"Gmail"});
Object.assign(I18N.en,{"hero.roles":"RPL Student|Aspiring Web Developer|Tech Enthusiast","about.tech":"Tech I Use","lbl.time":"Local time (WIB)","ct.name":"Your name","ct.msg":"Write a message...","ct.send":"Send Message","ct.copy":"Copy Email","ct.copied":"Email copied","ct.noemail":"Email not set yet","ct.instagram":"Instagram","ct.linkedin":"LinkedIn","ct.whatsapp":"WhatsApp","ct.email":"Gmail"});
Object.assign(I18N.es,{"hero.roles":"Estudiante de RPL|Aspirante a desarrollador web|Entusiasta de la tecnología","about.tech":"Tecnologías que uso","lbl.time":"Hora local (WIB)","ct.name":"Tu nombre","ct.msg":"Escribe un mensaje...","ct.send":"Enviar mensaje","ct.copy":"Copiar correo","ct.copied":"Correo copiado","ct.noemail":"Correo aún no configurado","ct.instagram":"Instagram","ct.linkedin":"LinkedIn","ct.whatsapp":"WhatsApp","ct.email":"Gmail"});
Object.assign(I18N.ja,{"hero.roles":"RPL専攻の学生|ウェブ開発者を目指して|テクノロジー愛好家","about.tech":"使用技術","lbl.time":"現地時間（WIB）","ct.name":"お名前","ct.msg":"メッセージを入力...","ct.send":"メッセージを送る","ct.copy":"メールをコピー","ct.copied":"メールをコピーしました","ct.noemail":"メール未設定","ct.instagram":"インスタグラム","ct.linkedin":"リンクトイン","ct.whatsapp":"ワッツアップ","ct.email":"Gメール"});

const _applyLang = applyLang;
applyLang = function (l) {
  _applyLang(l);
  $$("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  // alt foto prestasi mengikuti kata keterangannya
  $$(".shot").forEach(f => { f.querySelector("img").alt = f.querySelector("figcaption").textContent; });
};

function toast(m) {
  const e = $("#toast");
  e.textContent = m; e.classList.add("show");
  clearTimeout(toast.id); toast.id = setTimeout(() => e.classList.remove("show"), 2200);
}

function typing() {
  const el = $("#typed");
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) { el.textContent = t("hero.roles").split("|")[0]; return; }
  let w = 0, c = 0, del = false;
  (function tick() {
    const roles = t("hero.roles").split("|"), word = roles[w % roles.length];
    c += del ? -1 : 1;
    el.textContent = word.slice(0, Math.max(c, 0));
    let d = del ? 35 : 70;
    if (!del && c >= word.length) { del = true; d = 1400; }
    else if (del && c <= 0) { del = false; w++; d = 300; }
    setTimeout(tick, d);
  })();
}

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const setTheme = v => { root.dataset.theme = v; try { localStorage.setItem("rk-theme", v); } catch (e) {} };
  let th = "dark"; try { th = localStorage.getItem("rk-theme") || "dark"; } catch (e) {}
  setTheme(th);
  $("#theme").addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  const pg = $("#progress");
  addEventListener("scroll", () => {
    pg.style.transform = `scaleX(${scrollY / ((root.scrollHeight - innerHeight) || 1)})`;
  }, { passive: true });

  document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest(".card,.proj,.ach,.link,.skills");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });

  const clock = () => { $("#clock").textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" }).format(new Date()); };
  clock(); setInterval(clock, 30000);
  typing();
});

/* ===== Halaman detail prestasi: klik kotak untuk membuka penjelasan program ===== */
Object.assign(I18N.id,{"d.back": "Kembali", "d.about": "Pengertian", "d.use": "Fungsi dan Kegunaan", "d.learn": "Kode Singkat", "d.cert": "Sertifikat", "pg.html.about": "HTML (HyperText Markup Language) adalah bahasa markup yang digunakan untuk menyusun struktur halaman website. HTML berfungsi menentukan isi halaman, seperti judul, paragraf, gambar, tabel, tautan, dan formulir. HTML bekerja dengan tag atau elemen yang memberi tahu browser bagaimana konten harus ditampilkan. HTML menjadi fondasi setiap website dan biasanya dikombinasikan dengan CSS untuk tampilan serta JavaScript untuk interaksi.", "pg.html.use": "Menyusun kerangka dan struktur halaman website|Menampilkan teks, gambar, tabel, dan tautan|Membuat formulir untuk input data pengguna|Menjadi dasar tempat CSS dan JavaScript bekerja", "pg.html.code": "Membuat halaman sederhana dengan satu judul dan satu paragraf.", "pg.css.about": "CSS (Cascading Style Sheets) adalah bahasa gaya yang digunakan untuk mengatur tampilan halaman website yang dibuat dengan HTML. CSS berfungsi mengatur warna, jenis huruf, ukuran, jarak, dan tata letak elemen agar halaman terlihat menarik dan rapi. CSS bekerja dengan memilih elemen HTML melalui selector, lalu memberinya aturan gaya. Dengan CSS, satu desain bisa dipakai di banyak halaman sekaligus, dan halaman bisa menyesuaikan diri dengan layar HP, tablet, maupun komputer.", "pg.css.use": "Mengatur warna, jenis huruf, dan jarak elemen|Menyusun tata letak halaman dengan Flexbox dan Grid|Membuat tampilan responsif di berbagai ukuran layar|Menambahkan animasi dan efek transisi", "pg.css.code": "Memberi warna, ukuran, dan perataan tengah pada judul, lalu menata elemen .kartu berdampingan dengan jarak 16px.", "pg.javascript.about": "JavaScript adalah bahasa pemrograman yang digunakan untuk membuat halaman website menjadi interaktif dan dinamis. JavaScript berfungsi menjalankan logika di browser, seperti merespons klik tombol, memeriksa isi formulir, dan mengubah isi halaman tanpa memuat ulang. Selain di browser, JavaScript juga dapat berjalan di sisi server melalui Node.js. JavaScript biasanya dikombinasikan dengan HTML sebagai struktur dan CSS sebagai tampilan.", "pg.javascript.use": "Membuat halaman interaktif (tombol, menu, slider)|Memvalidasi isi formulir sebelum dikirim|Mengubah isi halaman secara dinamis tanpa memuat ulang|Membangun aplikasi web dan game sederhana", "pg.javascript.code": "Membuat fungsi sapa() lalu menampilkan hasilnya di konsol: Halo, Raka!", "pg.java.about": "Java adalah bahasa pemrograman berorientasi objek yang serbaguna dan banyak digunakan di dunia industri. Kode Java dikompilasi menjadi bytecode lalu dijalankan oleh Java Virtual Machine (JVM), sehingga program yang sama dapat berjalan di berbagai sistem operasi tanpa diubah. Java menggunakan konsep class dan objek (OOP) untuk menyusun program secara terstruktur. Bahasa ini dikenal stabil, aman, dan memiliki ekosistem pustaka yang luas.", "pg.java.use": "Mengembangkan aplikasi Android dan desktop|Membangun sistem backend skala besar|Membuat perangkat lunak perbankan dan perusahaan|Mempelajari konsep pemrograman berorientasi objek", "pg.java.code": "Program Java pertama: menampilkan teks Halo, Raka ke layar.", "pg.python.about": "Python adalah bahasa pemrograman tingkat tinggi yang dikenal dengan sintaks sederhana dan mudah dibaca. Python bersifat serbaguna, sehingga dipakai di banyak bidang, mulai dari pengembangan web dan otomatisasi hingga analisis data dan kecerdasan buatan. Kode Python tidak memakai tanda kurung kurawal, struktur programnya ditentukan oleh indentasi. Karena mudah dipelajari dan memiliki banyak pustaka, Python sering dipilih sebagai bahasa pertama bagi pemula.", "pg.python.use": "Analisis data dan kecerdasan buatan|Mengotomatisasi tugas berulang dengan skrip|Pengembangan web sisi server|Belajar dasar logika pemrograman", "pg.python.code": "Perulangan 3 kali yang mencetak sapaan beserta nomornya.", "pg.sql.about": "SQL (Structured Query Language) adalah bahasa standar yang digunakan untuk mengelola dan mengakses data pada basis data relasional. SQL berfungsi untuk mengambil, menambah, mengubah, dan menghapus data yang tersimpan dalam tabel. Data pada basis data relasional disusun dalam tabel yang terdiri dari baris dan kolom, dan antartabel dapat dihubungkan. SQL digunakan oleh banyak sistem basis data seperti MySQL, PostgreSQL, dan SQL Server.", "pg.sql.use": "Mengambil data dengan SELECT|Menambah, mengubah, dan menghapus data|Menyaring dan mengurutkan data|Menjadi dasar penyimpanan data aplikasi dan laporan", "pg.sql.code": "Mengambil nama dan jurusan siswa jurusan RPL, diurutkan berdasarkan nama."});
Object.assign(I18N.en,{"d.back": "Back", "d.about": "Definition", "d.use": "Functions and Uses", "d.learn": "Short Code", "d.cert": "Certificate", "pg.html.about": "HTML (HyperText Markup Language) is a markup language used to build the structure of web pages. HTML defines the content of a page, such as headings, paragraphs, images, tables, links, and forms. It works through tags, or elements, that tell the browser how content should be displayed. HTML is the foundation of every website and is usually combined with CSS for appearance and JavaScript for interaction.", "pg.html.use": "Building the skeleton and structure of a website|Displaying text, images, tables, and links|Creating forms for user data input|Serving as the base that CSS and JavaScript work on", "pg.html.code": "Creates a simple page with one heading and one paragraph.", "pg.css.about": "CSS (Cascading Style Sheets) is the style language used to control how web pages built with HTML look. CSS sets the colors, fonts, sizes, spacing, and layout of elements so a page looks attractive and tidy. It works by selecting HTML elements with selectors and giving them style rules. With CSS, one design can be shared across many pages, and pages can adapt to phone, tablet, and computer screens.", "pg.css.use": "Setting colors, fonts, and element spacing|Arranging page layouts with Flexbox and Grid|Making responsive designs for different screen sizes|Adding animations and transition effects", "pg.css.code": "Sets the color, size, and centering of the heading, then places .kartu elements side by side with a 16px gap.", "pg.javascript.about": "JavaScript is a programming language used to make web pages interactive and dynamic. It runs logic in the browser, such as responding to button clicks, checking form input, and changing page content without reloading. Beyond the browser, JavaScript can also run on the server through Node.js. It is usually combined with HTML for structure and CSS for appearance.", "pg.javascript.use": "Building interactive pages (buttons, menus, sliders)|Validating form input before it is sent|Changing page content dynamically without reloading|Building web apps and simple games", "pg.javascript.code": "Defines a sapa() function and prints the result to the console: Halo, Raka!", "pg.java.about": "Java is a versatile object-oriented programming language widely used in industry. Java code is compiled into bytecode and run by the Java Virtual Machine (JVM), so the same program can run on different operating systems without changes. Java uses classes and objects (OOP) to organize programs in a structured way. It is known for being stable, secure, and having a large library ecosystem.", "pg.java.use": "Developing Android and desktop applications|Building large-scale backend systems|Creating banking and enterprise software|Learning object-oriented programming concepts", "pg.java.code": "A first Java program: prints the text Halo, Raka to the screen.", "pg.python.about": "Python is a high-level programming language known for its simple, readable syntax. It is versatile and used in many fields, from web development and automation to data analysis and artificial intelligence. Python code uses no curly braces; indentation defines the program structure. Because it is easy to learn and has many libraries, Python is often chosen as a first language for beginners.", "pg.python.use": "Data analysis and artificial intelligence|Automating repetitive tasks with scripts|Server-side web development|Learning programming logic basics", "pg.python.code": "A loop that runs 3 times and prints a greeting with its number.", "pg.sql.about": "SQL (Structured Query Language) is the standard language for managing and accessing data in relational databases. SQL is used to retrieve, add, update, and delete data stored in tables. Data in a relational database is organized into tables made of rows and columns, and tables can be linked to each other. SQL is used by many database systems such as MySQL, PostgreSQL, and SQL Server.", "pg.sql.use": "Retrieving data with SELECT|Adding, updating, and deleting data|Filtering and sorting data|The foundation for storing app and report data", "pg.sql.code": "Retrieves the name and major of RPL students, sorted by name."});
Object.assign(I18N.es,{"d.back": "Volver", "d.about": "Definición", "d.use": "Funciones y usos", "d.learn": "Código breve", "d.cert": "Certificado", "pg.html.about": "HTML (HyperText Markup Language) es un lenguaje de marcado que se usa para construir la estructura de las páginas web. HTML define el contenido de una página, como títulos, párrafos, imágenes, tablas, enlaces y formularios. Funciona mediante etiquetas, o elementos, que indican al navegador cómo debe mostrarse el contenido. HTML es la base de todo sitio web y suele combinarse con CSS para la apariencia y con JavaScript para la interacción.", "pg.html.use": "Construir el esqueleto y la estructura de un sitio web|Mostrar texto, imágenes, tablas y enlaces|Crear formularios para la entrada de datos|Ser la base sobre la que trabajan CSS y JavaScript", "pg.html.code": "Crea una página sencilla con un título y un párrafo.", "pg.css.about": "CSS (Cascading Style Sheets) es el lenguaje de estilos que se usa para controlar el aspecto de las páginas web creadas con HTML. CSS define los colores, las fuentes, los tamaños, los espacios y la disposición de los elementos para que la página se vea atractiva y ordenada. Funciona seleccionando elementos HTML mediante selectores y asignándoles reglas de estilo. Con CSS, un mismo diseño puede compartirse entre muchas páginas, y estas pueden adaptarse a pantallas de móvil, tableta y computadora.", "pg.css.use": "Definir colores, fuentes y espaciado de los elementos|Organizar el diseño de la página con Flexbox y Grid|Crear diseños adaptables a distintos tamaños de pantalla|Añadir animaciones y efectos de transición", "pg.css.code": "Da color, tamaño y centrado al título, y coloca los elementos .kartu en fila con 16 px de separación.", "pg.javascript.about": "JavaScript es un lenguaje de programación que se usa para hacer las páginas web interactivas y dinámicas. Ejecuta la lógica en el navegador, como responder a los clics de un botón, comprobar un formulario y cambiar el contenido de la página sin recargarla. Además del navegador, JavaScript también puede ejecutarse en el servidor mediante Node.js. Normalmente se combina con HTML para la estructura y con CSS para la apariencia.", "pg.javascript.use": "Crear páginas interactivas (botones, menús, carruseles)|Validar los datos de un formulario antes de enviarlos|Cambiar el contenido de la página sin recargar|Desarrollar aplicaciones web y juegos sencillos", "pg.javascript.code": "Define la función sapa() y muestra el resultado en la consola: Halo, Raka!", "pg.java.about": "Java es un lenguaje de programación orientado a objetos, versátil y muy usado en la industria. El código Java se compila a bytecode y lo ejecuta la Máquina Virtual de Java (JVM), así que el mismo programa funciona en distintos sistemas operativos sin cambios. Java usa clases y objetos (POO) para organizar los programas de forma estructurada. Es conocido por ser estable, seguro y contar con un amplio ecosistema de bibliotecas.", "pg.java.use": "Desarrollar aplicaciones Android y de escritorio|Construir sistemas backend a gran escala|Crear software bancario y empresarial|Aprender los conceptos de la programación orientada a objetos", "pg.java.code": "Un primer programa en Java: muestra en pantalla el texto Halo, Raka.", "pg.python.about": "Python es un lenguaje de programación de alto nivel conocido por su sintaxis sencilla y legible. Es versátil y se usa en muchos campos, desde el desarrollo web y la automatización hasta el análisis de datos y la inteligencia artificial. El código Python no usa llaves; la estructura del programa se define con la sangría. Por ser fácil de aprender y contar con muchas bibliotecas, suele elegirse como primer lenguaje para principiantes.", "pg.python.use": "Análisis de datos e inteligencia artificial|Automatizar tareas repetitivas con scripts|Desarrollo web del lado del servidor|Aprender los fundamentos de la lógica de programación", "pg.python.code": "Un bucle que se repite 3 veces e imprime un saludo con su número.", "pg.sql.about": "SQL (Structured Query Language) es el lenguaje estándar para gestionar y acceder a los datos de las bases de datos relacionales. SQL sirve para consultar, agregar, modificar y eliminar los datos guardados en tablas. En una base de datos relacional los datos se organizan en tablas formadas por filas y columnas, y las tablas pueden relacionarse entre sí. Lo usan muchos sistemas de bases de datos, como MySQL, PostgreSQL y SQL Server.", "pg.sql.use": "Consultar datos con SELECT|Agregar, modificar y eliminar datos|Filtrar y ordenar datos|Ser la base del almacenamiento de datos de aplicaciones e informes", "pg.sql.code": "Consulta el nombre y la especialidad de los estudiantes de RPL, ordenados por nombre."});
Object.assign(I18N.ja,{"d.back": "戻る", "d.about": "定義", "d.use": "機能と用途", "d.learn": "短いコード", "d.cert": "修了証", "pg.html.about": "HTML（HyperText Markup Language）は、ウェブページの構造を組み立てるためのマークアップ言語です。HTMLは、見出し、段落、画像、表、リンク、フォームなど、ページの内容を定義します。タグ（要素）を使って、コンテンツをどのように表示するかをブラウザに伝えます。HTMLはすべてのウェブサイトの土台であり、通常、見た目はCSS、動きはJavaScriptと組み合わせて使われます。", "pg.html.use": "ウェブサイトの骨組みと構造を作る|テキスト・画像・表・リンクを表示する|ユーザーがデータを入力するフォームを作る|CSSやJavaScriptが働くための土台になる", "pg.html.code": "見出しと段落がひとつずつあるシンプルなページを作ります。", "pg.css.about": "CSS（Cascading Style Sheets）は、HTMLで作られたウェブページの見た目を整えるためのスタイル言語です。CSSは、要素の色、フォント、大きさ、余白、レイアウトを指定し、ページを見やすく整えます。セレクターでHTMLの要素を選び、そこにスタイルのルールを与えることで動作します。CSSを使えば、ひとつのデザインを多くのページで共有でき、スマートフォン、タブレット、パソコンの画面にも合わせられます。", "pg.css.use": "要素の色・フォント・余白を指定する|FlexboxやGridでページのレイアウトを組む|さまざまな画面サイズに対応するデザインを作る|アニメーションやトランジション効果を加える", "pg.css.code": "見出しの色・大きさ・中央揃えを指定し、.kartu要素を16pxの間隔で横に並べます。", "pg.javascript.about": "JavaScriptは、ウェブページをインタラクティブで動的にするためのプログラミング言語です。ボタンのクリックへの反応、フォーム入力のチェック、ページを再読み込みせずに内容を変えるといった処理をブラウザ上で実行します。ブラウザ以外でも、Node.jsを使えばサーバー側で動かせます。通常は、構造を担うHTML、見た目を担うCSSと組み合わせて使われます。", "pg.javascript.use": "ボタンやメニュー、スライダーなどの操作を作る|送信前にフォームの入力内容をチェックする|再読み込みなしでページの内容を動的に変える|ウェブアプリや簡単なゲームを作る", "pg.javascript.code": "sapa()関数を定義し、結果をコンソールに表示します：Halo, Raka!", "pg.java.about": "Javaは、汎用性が高く、産業界で広く使われているオブジェクト指向のプログラミング言語です。Javaのコードはバイトコードにコンパイルされ、Java仮想マシン（JVM）で実行されるため、同じプログラムを変更せずにさまざまなOSで動かせます。Javaはクラスとオブジェクト（OOP）を使って、プログラムを整理して組み立てます。安定性と安全性が高く、豊富なライブラリがあることでも知られています。", "pg.java.use": "Androidやデスクトップのアプリを開発する|大規模なバックエンドシステムを構築する|金融や企業向けのソフトウェアを作る|オブジェクト指向プログラミングの考え方を学ぶ", "pg.java.code": "最初のJavaプログラム：Halo, Rakaという文字を画面に表示します。", "pg.python.about": "Pythonは、シンプルで読みやすい構文で知られる高水準のプログラミング言語です。汎用性が高く、ウェブ開発や自動化から、データ分析やAIまで、さまざまな分野で使われています。Pythonのコードは波括弧を使わず、インデント（字下げ）でプログラムの構造を表します。学びやすくライブラリも豊富なため、初心者の最初の言語としてよく選ばれます。", "pg.python.use": "データ分析とAI|スクリプトによる繰り返し作業の自動化|サーバー側のウェブ開発|プログラミングの論理的思考の基礎を学ぶ", "pg.python.code": "3回繰り返し、番号付きのあいさつを表示するループです。", "pg.sql.about": "SQL（Structured Query Language）は、リレーショナルデータベースのデータを管理し、アクセスするための標準的な言語です。SQLを使うと、テーブルに保存されたデータの取得、追加、更新、削除ができます。リレーショナルデータベースでは、データは行と列からなるテーブルに整理され、テーブル同士を関連づけられます。MySQL、PostgreSQL、SQL Serverなど多くのデータベースシステムで使われています。", "pg.sql.use": "SELECTでデータを取得する|データの追加・更新・削除を行う|データの絞り込みと並べ替えを行う|アプリやレポートのデータ保存の基盤になる", "pg.sql.code": "RPL専攻の学生の名前と専攻を、名前順に取得します。"});

Object.assign(I18N.id,{"pj.open":"Buka Proyek","pj.repo":"Kode Sumber","pj.tech":"Teknologi","pj.about":"Tentang Proyek"});
Object.assign(I18N.en,{"pj.open":"Open Project","pj.repo":"Source Code","pj.tech":"Technologies","pj.about":"About the Project"});
Object.assign(I18N.es,{"pj.open":"Abrir proyecto","pj.repo":"Código fuente","pj.tech":"Tecnologías","pj.about":"Sobre el proyecto"});
Object.assign(I18N.ja,{"pj.open":"プロジェクトを開く","pj.repo":"ソースコード","pj.tech":"使用技術","pj.about":"プロジェクトについて"});

(function () {
  const PG = ["html", "css", "javascript", "java", "python", "sql"];
  let cur = -1, curP = -1, page = null;
  const CODE = {"html": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <title>Halo</title>\n</head>\n<body>\n  <h1>Halo, Dunia!</h1>\n  <p>Ini halaman pertama saya.</p>\n</body>\n</html>", "css": "h1 {\n  color: #2f7bff;\n  font-size: 2rem;\n  text-align: center;\n}\n\n.kartu {\n  display: flex;\n  gap: 16px;\n}", "javascript": "const nama = \"Raka\";\n\nfunction sapa(n) {\n  return \"Halo, \" + n + \"!\";\n}\n\nconsole.log(sapa(nama));\n// Halo, Raka!", "java": "public class Main {\n  public static void main(String[] args) {\n    String nama = \"Raka\";\n    System.out.println(\"Halo, \" + nama);\n  }\n}", "python": "nama = \"Raka\"\n\nfor i in range(1, 4):\n    print(i, \"Halo,\", nama)\n\n# 1 Halo, Raka\n# 2 Halo, Raka\n# 3 Halo, Raka", "sql": "SELECT nama, jurusan\nFROM siswa\nWHERE jurusan = 'RPL'\nORDER BY nama;"};
  const esc = x => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const st = document.createElement("style");
  st.textContent = `
.shot,.proj{cursor:pointer}
.pg-ph{display:grid;place-items:center;font:700 4rem var(--head);color:#cfe0ff;background:linear-gradient(135deg,var(--royal),var(--navy2))}
.pg-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.pg-tags{margin-top:6px}
.shot::after{content:"→";position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--electric);color:#fff;font-size:1rem;opacity:0;transform:translateX(-6px);transition:.25s}
.shot:hover::after,.shot:focus-visible::after{opacity:1;transform:none}
.pg{position:fixed;inset:0;z-index:45;overflow-y:auto;background:var(--navy);padding:calc(var(--nav) + 28px) 0 60px;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .3s,transform .3s,visibility .3s}
.pg.open{opacity:1;visibility:visible;transform:none}
body.pg-open .nav{background:rgba(5,13,36,.92);backdrop-filter:blur(14px);border-color:var(--line)}
:root[data-theme=light] body.pg-open .nav{background:rgba(243,247,255,.92)}
.pg-in{width:min(900px,100% - 40px);margin-inline:auto}
.pg-back{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:1px solid var(--line);border-radius:999px;color:var(--soft);font-size:.92rem;transition:.2s}
.pg-back:hover{border-color:var(--electric);color:var(--white)}
.pg-kick{margin:28px 0 6px;color:var(--electric);font:600 .85rem var(--head);letter-spacing:.04em}
.pg h2{margin-bottom:24px}
.pg-cert{margin:0 0 32px;border-radius:16px;overflow:hidden;border:1px solid var(--line);background:var(--card);aspect-ratio:1475/1041}
.pg-cert img{width:100%;height:100%;object-fit:cover;display:block}
.pg-grid{display:grid;gap:18px}
.pg-grid section{padding:24px;border:1px solid var(--line);border-radius:16px;background:var(--card)}
.pg-grid h3{margin-bottom:12px;font-size:1.05rem;color:var(--soft)}
.pg-grid p{opacity:.9}
.pg-grid ul{display:grid;gap:8px}
.pg-grid li{position:relative;padding-left:22px}
.pg-grid li::before{content:"";position:absolute;left:0;top:.7em;width:8px;height:8px;border-radius:50%;background:var(--electric)}
.pg-code{margin:0 0 12px;padding:16px;border-radius:12px;background:#020817;border:1px solid var(--line);overflow-x:auto;font:.85rem/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe0ff;tab-size:2}
.pg-grid .pg-cap{font-size:.9rem;opacity:.8}
.pg-two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.pg-nav{display:flex;justify-content:space-between;gap:12px;margin-top:32px;flex-wrap:wrap}
.pg-nav button{padding:12px 20px;border:1px solid var(--line);border-radius:12px;font-weight:600;transition:.2s}
.pg-nav button:hover{border-color:var(--electric);background:rgba(47,123,255,.15)}
@media(max-width:700px){.pg-two{grid-template-columns:1fr}}
`;
  document.head.appendChild(st);

  const list = k => t(k).split("|").map(x => `<li>${x}</li>`).join("");
  function render(i) {
    const key = "pg." + PG[i] + ".", title = t("w" + (i + 1));
    const prev = (i + 5) % 6, next = (i + 1) % 6;
    page.innerHTML = `<div class="pg-in">
      <button class="pg-back" data-pg="back">← ${t("d.back")}</button>
      <p class="pg-kick">${t("ach.title").toUpperCase()} ${String(i + 1).padStart(2, "0")} / 06</p>
      <h2>${title}</h2>
      <figure class="pg-cert"><img src="${CONFIG.achievements[i].img}" alt="${t("d.cert")} — ${title}" onerror="this.style.visibility='hidden'"></figure>
      <div class="pg-grid">
        <section><h3>${t("d.about")}</h3><p>${t(key + "about")}</p></section>
        <div class="pg-two">
          <section><h3>${t("d.use")}</h3><ul>${list(key + "use")}</ul></section>
          <section><h3>${t("d.learn")}</h3><pre class="pg-code"><code>${esc(CODE[PG[i]])}</code></pre><p class="pg-cap">${t(key + "code")}</p></section>
        </div>
      </div>
      <nav class="pg-nav"><button data-pg="${prev}">← ${t("w" + (prev + 1))}</button><button data-pg="${next}">${t("w" + (next + 1))} →</button></nav>
    </div>`;
  }

  function renderProject(i) {
    const list0 = CONFIG.projects, p = list0[i], n = list0.length;
    const title = p.name || t("pe.t");
    const prev = (i + n - 1) % n, next = (i + 1) % n;
    const nm = x => list0[x].name || t("pe.t");
    const media = p.img
      ? `<figure class="pg-cert"><img src="${p.img}" alt="${title}" onerror="this.style.visibility='hidden'"></figure>`
      : `<figure class="pg-cert pg-ph"><span>${String(i + 1).padStart(2, "0")}</span></figure>`;
    const tags = (p.tech || []).length ? `<ul class="tags pg-tags">${p.tech.map(x => `<li>${x}</li>`).join("")}</ul>` : "";
    const links = (p.url || p.repo) ? `<div class="pg-links">${p.url ? `<a class="btn btn--primary" href="${p.url}" target="_blank" rel="noopener">${t("pj.open")} ↗</a>` : ""}${p.repo ? `<a class="btn btn--ghost" href="${p.repo}" target="_blank" rel="noopener">${t("pj.repo")} ↗</a>` : ""}</div>` : "";
    page.innerHTML = `<div class="pg-in">
      <button class="pg-back" data-pj="back">← ${t("d.back")}</button>
      <p class="pg-kick">${t("projects.title").toUpperCase()} ${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")} · ${t(p.cat).toUpperCase()}</p>
      <h2>${title}</h2>
      ${media}
      <div class="pg-grid">
        <section><h3>${t("pj.about")}</h3><p>${t(p.desc)}</p>${tags}${links}</section>
      </div>
      <nav class="pg-nav"><button data-pj="${prev}">← ${nm(prev)}</button><button data-pj="${next}">${nm(next)} →</button></nav>
    </div>`;
  }

  function sync() {
    const m = location.hash.match(/^#program-(\w+)$/), q = location.hash.match(/^#proyek-(\d+)$/);
    const i = m ? PG.indexOf(m[1]) : -1;
    let j = q ? +q[1] - 1 : -1;
    if (j < 0 || j >= CONFIG.projects.length) j = -1;
    if (i >= 0 || j >= 0) {
      cur = i; curP = j;
      if (i >= 0) render(i); else renderProject(j);
      page.scrollTop = 0;
      page.classList.add("open");
      document.body.classList.add("pg-open");
      document.body.style.overflow = "hidden";
      $(".pg-back", page).focus({ preventScroll: true });
    } else if (cur >= 0 || curP >= 0) {
      cur = -1; curP = -1;
      page.classList.remove("open");
      document.body.classList.remove("pg-open");
      document.body.style.overflow = "";
    }
  }

  const _a2 = applyLang;
  applyLang = function (l) { _a2(l); if (page && cur >= 0) render(cur); else if (page && curP >= 0) renderProject(curP); };

  document.addEventListener("DOMContentLoaded", () => {
    page = document.createElement("div");
    page.className = "pg";
    page.setAttribute("role", "dialog");
    page.setAttribute("aria-modal", "true");
    document.body.appendChild(page);

    page.addEventListener("click", e => {
      const b = e.target.closest("[data-pg],[data-pj]");
      if (!b) return;
      if (b.dataset.pj !== undefined) location.hash = b.dataset.pj === "back" ? "#projects" : "#proyek-" + (+b.dataset.pj + 1);
      else location.hash = b.dataset.pg === "back" ? "#achievements" : "#program-" + PG[+b.dataset.pg];
    });
    document.addEventListener("click", e => {
      const f = e.target.closest && e.target.closest(".shot");
      if (f) location.hash = "#program-" + PG[$$(".shot").indexOf(f)];
      const c = e.target.closest && e.target.closest(".proj");
      if (c) location.hash = "#proyek-" + ($$(".proj").indexOf(c) + 1);
    });
    document.addEventListener("keydown", e => {
      if ((cur >= 0 || curP >= 0) && e.key === "Escape") { location.hash = cur >= 0 ? "#achievements" : "#projects"; return; }
      const f = e.target.closest && e.target.closest(".shot");
      if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = "#program-" + PG[$$(".shot").indexOf(f)]; }
    });
    addEventListener("hashchange", sync);
    sync();
  });
})();