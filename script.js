// 中英切換：記住上次的選擇；第一次來時看瀏覽器語言
const root = document.documentElement;
const btn = document.getElementById("lang");

function setLang(lang) {
  root.lang = lang === "en" ? "en" : "zh-Hant";
  btn.textContent = lang === "en" ? "中文" : "English";
}

let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
setLang(saved || (navigator.language.startsWith("zh") ? "zh" : "en"));

btn.addEventListener("click", () => {
  const next = root.lang === "en" ? "zh" : "en";
  setLang(next);
  try { localStorage.setItem("lang", next); } catch {}
});

// 捲動時，選單標出目前看到的區塊
const links = [...document.querySelectorAll("nav a")];
const sections = links.map((a) => document.querySelector(a.hash));

function mark() {
  const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4;
  let now = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < 160) now = i; });
  if (atEnd && scrollY > 0) now = sections.length - 1;
  links.forEach((a, i) => a.classList.toggle("on", i === now));
}
addEventListener("scroll", mark, { passive: true });
addEventListener("resize", mark);
mark();
