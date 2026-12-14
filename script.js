/* =====================================================
   EDIT DATA UNDANGAN DI SINI SAJA
   ===================================================== */
const DATA = {
  title: "Eman & Yeni",
  groomName: "Soleman Kadjah Radjah, S.Th",
  brideName: "Yeni Suryani Yunus, S.PDK",
  groomParents: "Anak ke-5, putra ke-4 dari Alm. Bpk. Daniel Radjah & Ibu Yohbet Pati Ropa",
  brideParents: "Anak ke-6, putri ke-2 dari Alm. Bpk. Daniel Radjah & Ibu Mathelda Radja Lay",
  // Pemberkatan & resepsi: Minggu, 20 Desember 2026
  countdownTo: "2026-12-20T20:00:00+08:00",
  dateLong: "Minggu, 20 Desember 2026",
  verse: "\u201cDan di atas semuanya itu: kenakanlah kasih, sebagai pengikat yang mempersatukan dan menyempurnakan.\u201d",
  verseRef: "Kolose 3 : 14",
  intro: "Dengan penuh sukacita dan rasa syukur kepada Tuhan, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam rangkaian acara pernikahan kami.",
  invite: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
  closing: "Terima kasih atas doa dan kehadiran Bapak/Ibu/Saudara/i. Tuhan memberkati.",
  events: [
    { name: "Sambung Tangan (Ihi Kenoto)", date: "Kamis, 17 Desember 2026", time: "Pukul 10.00 WITA s.d. selesai", place: "Pastori GKS Jemaat Kandara", link: "https://www.google.com/maps/search/?api=1&query=GKS+Kandara+Sumba+Timur", embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59817.166244494656!2d120.2031149486328!3d-9.665354199999992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2c4c9b341b7ca863%3A0xd11be457ecfdcc8b!2sGKS%20Kandara!5e1!3m2!1sid!2sid!4v1797254046512!5m2!1sid!2sid" },
    { name: "Hemata Kenoto", date: "Jumat, 18 Desember 2026", time: "Pukul 14.00 WITA", place: "Kaiku - Ujung Bandara" },
    { name: "Pemberkatan Nikah", date: "Minggu, 20 Desember 2026", time: "Pukul 08.00 WITA", place: "GKS Jemaat Kandara" },
    { name: "Resepsi Pernikahan", date: "Minggu, 20 Desember 2026", time: "Pukul 20.00 WITA s.d. selesai", place: "Kaiku - Ujung Bandara", link: "https://www.google.com/maps?q=-9.66286893,120.29694175", embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3738.6005052008954!2d120.29694175!3d-9.66286893!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2c4c9bef735e7051%3A0x3f2b95bb76ad2a0f!2sRumah%20charles%20oliver!5e1!3m2!1sid!2sid!4v1797253893752!5m2!1sid!2sid" }
  ],
  storyLead: "Tak ada pertemuan yang kebetulan. Semua sudah Tuhan atur dengan begitu indah.",
  story: [
    { title: "Tahun 2017", text: "Kami pertama kali dipertemukan dalam sebuah percakapan premtoar calon Pendeta GKS Laipori. Saat itu kami hanyalah dua orang asing yang saling bertukar nomor, tanpa tahu bahwa dari nomor itulah sebuah kisah besar akan dimulai.\n\nHari demi hari, dari sekadar berteman, kami menjadi tempat berbagi cerita. Sering berkontak, saling menguatkan, saling mendoakan, dan saling menjaga dari jauh." },
    { title: "Tahun 2023", text: "Setelah enam tahun berteman, Tuhan akhirnya membukakan hati kami. Apa yang dulu hanya persahabatan, berubah menjadi rasa yang lebih dalam. Dengan penuh syukur, kami memutuskan untuk resmi menjalin kasih sebagai sepasang kekasih." },
    { title: "Tahun 2026", text: "Dan kini, setelah melewati penantian yang panjang, Tuhan telah menyatukan dua hati ini menjadi satu. Dengan penuh sukacita dan rasa syukur, kami memutuskan untuk melangkah ke janji yang suci, mengikat kasih kami di hadapan Tuhan.\n\nBukan lagi sekadar teman. Bukan lagi sekadar kekasih. Tetapi menjadi satu keluarga, satu tujuan, dan satu doa untuk selamanya." }
  ],
  storyEnd: "\u201cDemikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.\u201d",
  storyEndRef: "Matius 19 : 6",
  gallery: ["img/foto1.jpeg", "img/foto2.jpeg", "img/foto3.jpeg", "img/foto4.jpeg", "img/foto5.jpeg", "img/foto6.jpeg"]
};

/* ===================================================== */
const $ = (s, el = document) => el.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// Isi teks dari data
document.querySelectorAll("[data-bind]").forEach(el => { el.textContent = DATA[el.dataset.bind] || ""; });
document.title = "Undangan " + DATA.title;

// Nama tamu dari link: ?nama=Alfred  (textContent = aman dari injeksi)
const guest = new URLSearchParams(location.search).get("nama");
if (guest) $("#guestName").textContent = guest;

// Acara, peta, cerita, galeri, amplop
$("#eventList").innerHTML = DATA.events.map(e => {
  // link = link Google Maps; coord = "lintang,bujur" untuk peta tersemat
  const url = e.link || (e.coord ? "https://www.google.com/maps?q=" + e.coord : "");
  const label = "Buka di Google Maps";
  const src = e.embed || (e.coord ? "https://www.google.com/maps?q=" + encodeURIComponent(e.coord) + "&hl=id&z=17&output=embed" : "");
  const map = src ? `<iframe src="${esc(src)}" title="Peta ${esc(e.name)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` : "";
  return `<div class="event"><h3>${esc(e.name)}</h3><p>${esc(e.date)}</p><p>${esc(e.time)}</p><p>${esc(e.place)}</p>${url ? `<p><a class="maplink" href="${esc(url)}" target="_blank" rel="noopener">${label}</a></p>` : ""}${map}</div>`;
}).join("");
$("#storyList").innerHTML = DATA.story.map(s =>
  `<div class="story-item"><h3>${esc(s.title)}</h3>${s.text.split("\n\n").map(p => `<p>${esc(p)}</p>`).join("")}</div>`).join("");
$("#galleryGrid").innerHTML = DATA.gallery.map((src, i) =>
  `<img src="${esc(src)}" alt="Foto ${i + 1}" loading="lazy">`).join("");

// Lightbox galeri
const lb = $("#lightbox");
$("#galleryGrid").addEventListener("click", e => {
  if (e.target.tagName !== "IMG") return;
  $("img", lb).src = e.target.src; lb.hidden = false;
});
lb.addEventListener("click", () => lb.hidden = true);
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

// Buka undangan + musik
const bgm = $("#bgm"), musicBtn = $("#musicBtn");
$("#openBtn").addEventListener("click", () => {
  $("#cover").classList.add("open");
  document.body.classList.add("opened");
  $("#nav").hidden = false;
  document.body.classList.remove("locked");
  musicBtn.hidden = false;
  bgm.play().then(() => musicBtn.classList.add("on")).catch(() => {});
  setTimeout(() => $("#cover").style.display = "none", 1000);
});
musicBtn.addEventListener("click", () => {
  if (bgm.paused) { bgm.play(); musicBtn.classList.add("on"); }
  else { bgm.pause(); musicBtn.classList.remove("on"); }
});

// Hitung mundur
const target = new Date(DATA.countdownTo).getTime();
function tick() {
  const d = Math.max(0, target - Date.now());
  $("#cd-d").textContent = Math.floor(d / 864e5);
  $("#cd-h").textContent = Math.floor(d % 864e5 / 36e5);
  $("#cd-m").textContent = Math.floor(d % 36e5 / 6e4);
  $("#cd-s").textContent = Math.floor(d % 6e4 / 1e3);
}
tick(); setInterval(tick, 1000);

// ===== Hiasan bunga & animasi =====
document.querySelectorAll("[data-deco]").forEach(sec => sec.dataset.deco.split(",").forEach(p =>
  sec.insertAdjacentHTML("beforeend", `<svg class="deco ${p}" viewBox="0 0 220 220" aria-hidden="true"><g class="sway"><use href="#corner"/></g></svg>`)));

const orn = '<svg class="orn" viewBox="0 0 180 28" aria-hidden="true"><path d="M10 14H70M110 14H170" stroke="currentColor" stroke-width="1"/><use href="#flower" fill="#d98f8f" transform="translate(90 14) scale(.55)"/></svg>';
document.querySelectorAll(".intro>h2,.events>h2,.story>h2,.gallery>h2").forEach(h => h.insertAdjacentHTML("beforebegin", orn));

// Muncul saat di-scroll
const targets = ".orn,section>h2,.verse blockquote,.verse cite,.intro p,.couple article,.amp,.event,.story-lead,.story-item,.story-end,.story cite,.invite,#galleryGrid img,footer p,footer h2";
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15, rootMargin: "0px 0px -6% 0px" }) : null;
document.querySelectorAll(targets).forEach(el => {
  el.classList.add("reveal");
  el.dataset.a = el.matches(".couple article:first-of-type") ? "left" : el.matches(".couple article:last-of-type") ? "right" : el.matches(".amp,#galleryGrid img") ? "zoom" : "up";
  const n = [...el.parentNode.children].filter(c => c.classList.contains("reveal")).indexOf(el);
  el.style.setProperty("--d", (n % 4) * .12 + "s");
  io ? io.observe(el) : el.classList.add("in");
});

// Kelopak berjatuhan
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const box = $("#petals"), cols = ["#d98f8f", "#e8b4b0", "#f0d6a8", "#f3e3df"];
  for (let i = 0; i < 16; i++) {
    const p = document.createElement("i"), r = Math.random;
    p.className = "petal";
    p.style.cssText = `left:${r() * 100}%;--s:${8 + r() * 8}px;--c:${cols[i % 4]};--t:${10 + r() * 8}s;--dl:${-r() * 14}s;--x:${(r() - .5) * 160}px`;
    box.appendChild(p);
  }
}