// Antet, subsol și programul, ale paginii
const PHONE = "+373 68 284 441",
  TEL = "tel:+37368284441";
const LINKS = [
  ["#acasa", "Acasă"],
  ["#meniu", "Meniu"],
  ["#bauturi", "Băuturi"],
  ["#contact", "Contact"],
];
const SOCIAL = [
  ["Instagram", "https://www.instagram.com/caffebar_calatorul/"],
  ["Facebook", "https://www.facebook.com/coffe.bar.calatorul.2024"],
  ["TikTok", "https://www.tiktok.com/@coffe.bar.cltorul"],
];

document.body.insertAdjacentHTML(
  "afterbegin",
  `<header class="top"><div class="wrap">
<a class="logo" href="#acasa">☕ Călăto<span>rul</span></a>
<nav class="links" id="links">${LINKS.map(([u, n]) => `<a href="${u}">${n}</a>`).join("")}</nav>
<a class="btn small" href="${TEL}">Sună</a>
<button class="burger" id="burger" aria-label="Deschide meniul">☰</button>
</div></header>`,
);
const links = document.getElementById("links");
document.getElementById("burger").onclick = () => links.classList.toggle("open");
links.onclick = () => links.classList.remove("open");

document.body.insertAdjacentHTML(
  "beforeend",
  `<footer><div class="wrap">
<div><b>Coffe Bar Călătorul</b>Restaurant · Pizzerie · Bar</div>
<div><b>Program</b>Luni 8:00 – 16:00<br>Marți – Duminică 8:00 – 00:00</div>
<div><b>Rezervări</b><a href="${TEL}">${PHONE}</a></div>
<div><b>Urmărește-ne</b>${SOCIAL.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" · ")}</div>
</div></footer>`,
);

// program: luni 8–16, restul zilelor 8–24
const HOURS = {
  0: [8, 24],
  1: [8, 16],
  2: [8, 24],
  3: [8, 24],
  4: [8, 24],
  5: [8, 24],
  6: [8, 24],
};
const now = new Date(),
  today = now.getDay(),
  time = now.getHours() + now.getMinutes() / 60;
const hm = (h) => (h === 24 ? "00" : h) + ":00";
const isOpen = time >= HOURS[today][0] && time < HOURS[today][1];
document.querySelectorAll("[data-status]").forEach((el) => {
  el.innerHTML = `<span class="dot${isOpen ? " on" : ""}"></span>${isOpen ? "Deschis acum, până la " + hm(HOURS[today][1]) : "Acum este închis"}`;
});
const table = document.getElementById("hours");
if (table) {
  const days = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];
  table.innerHTML = [1, 2, 3, 4, 5, 6, 0]
    .map(
      (d) =>
        `<tr class="${d === today ? "today" : ""}"><td>${days[d]}</td><td>${hm(HOURS[d][0])} – ${hm(HOURS[d][1])}</td></tr>`,
    )
    .join("");
}
