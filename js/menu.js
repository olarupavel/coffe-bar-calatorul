// Carduri de preparate, liste de băuturi și fereastra cu detalii
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const slug = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const DRINKS = ["Cafea & ceai", "Cocktailuri", "Răcoritoare", "Bere", "Vin", "Vodcă & divin"];
const ALL = Object.values(M).flat();

function card([name, size, price, desc]) {
  const img = IMG[name];
  const inner = `${img ? `<img src="images/${img}.webp" alt="" loading="lazy">` : ""}<h3>${esc(name)}</h3>${desc ? `<p>${esc(desc)}</p>` : ""}
 <div class="foot"><span class="price">${price} lei</span><span class="size">${esc(size)}</span></div>`;
  return img
    ? `<button class="card" data-dish="${esc(name)}">${inner}</button>`
    : `<div class="card plain">${inner}</div>`;
}
const row = ([name, size, price, desc]) =>
  `<div class="row"><div><b>${esc(name)}</b><small>${[size, desc].filter(Boolean).map(esc).join(" · ")}</small></div><span class="price">${price} lei</span></div>`;
const group = (items, draw) =>
  items.map((x) => (x[0] === "__" ? `<h3 class="sub">${esc(x[1])}</h3>` : draw(x))).join("");

// meniul și băuturile
const chips = document.getElementById("chips");
document.querySelectorAll("[data-type]").forEach((box) => {
  const drinks = box.dataset.type === "drinks";
  box.innerHTML = Object.keys(M)
    .filter((k) => DRINKS.includes(k) === drinks)
    .map(
      (k) =>
        `<div class="group" id="${slug(k)}"><h2>${esc(k)}</h2><div class="${drinks ? "list" : "grid"}">${group(M[k], drinks ? row : card)}</div></div>`,
    )
    .join("");
});
const groups = [...document.querySelectorAll(".group")];
chips.innerHTML = groups
  .map((g) => `<a href="#${g.id}">${g.querySelector("h2").innerHTML}</a>`)
  .join("");

// marchează categoria la care s-a ajuns
let current;
const mark = () => {
  let i = 0;
  groups.forEach((g, j) => {
    if (g.getBoundingClientRect().top < 200) i = j;
  });
  if (i === current) return;
  current = i;
  [...chips.children].forEach((a, j) => a.classList.toggle("on", i === j));
  const a = chips.children[i];
  chips.scrollTo({ left: a.offsetLeft - chips.clientWidth / 2 + a.clientWidth / 2 });
};
addEventListener("scroll", mark, { passive: true });

// preparate recomandate pe prima pagină
const top4 = document.getElementById("featured");
if (top4)
  top4.innerHTML = ["Călătorul", "Prosciutto Crudo", "Costiță de porc", "Salată cu ton"]
    .map((n) => card(ALL.find((x) => x[0] === n)))
    .join("");

// fereastra preparatului
document.body.insertAdjacentHTML("beforeend", '<dialog id="dish"></dialog>');
const dlg = document.getElementById("dish");
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-dish]");
  if (!b) return;
  const [name, size, price, desc] = ALL.find((x) => x[0] === b.dataset.dish);
  dlg.setAttribute("aria-label", name);
  dlg.innerHTML = `<button class="close" aria-label="Închide">✕</button><div class="in"><img src="images/${IMG[name]}.webp" alt="${esc(name)}"><h2>${esc(name)}</h2>
 <p>${[size, desc].filter(Boolean).map(esc).join(" · ")}</p><div class="foot"><span class="price">${price} lei</span><a class="btn" href="${TEL}">Comandă telefonic</a></div></div>`;
  dlg.showModal();
});
dlg.addEventListener("click", (e) => {
  if (e.target === dlg || e.target.closest(".close")) dlg.close();
});

// la deschiderea unui link de tip index.html#salate
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
mark();
