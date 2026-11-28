const $ = id => document.getElementById(id);
let category = "All", active = null;
let favorites = JSON.parse(localStorage.getItem("atFav") || "[]");
let recent = JSON.parse(localStorage.getItem("atRecent") || "[]");
window.ToolHandlers = window.ToolHandlers || {};

function save() {
  localStorage.setItem("atFav", JSON.stringify(favorites));
  localStorage.setItem("atRecent", JSON.stringify(recent));
}

$("categories").innerHTML = categories.map(c => `<button class="cat" data-cat="${c}">${c}</button>`).join("");
document.querySelectorAll(".cat").forEach(b => b.onclick = () => {
  category = b.dataset.cat;
  document.querySelectorAll(".cat").forEach(x => x.classList.toggle("active", x === b));
  render();
});

function render() {
  let q = $("search").value.toLowerCase();
  let list = data.filter(x => (
    category === "All" ||
    x.cat === category ||
    (category === "Favorites" && favorites.includes(x.name)) ||
    (category === "Recent" && recent.includes(x.name))
  ) && (x.name + " " + x.cat).toLowerCase().includes(q));

  $("heading").textContent = category === "All" ? "All tools" : category;
  $("count").textContent = list.length + " tools";
  $("grid").innerHTML = list.map(x => `<button class="tool" data-name="${x.name}"><span class="star" data-star="${x.name}">${favorites.includes(x.name) ? "★" : "☆"}</span><div class="ico">${x.icon}</div><strong>${x.name}</strong><small>${x.desc}</small></button>`).join("");

  document.querySelectorAll(".tool").forEach(b => b.onclick = e => {
    if (e.target.classList.contains("star")) return;
    openTool(b.dataset.name);
  });

  document.querySelectorAll(".star").forEach(b => b.onclick = e => {
    e.stopPropagation();
    let n = b.dataset.star;
    favorites = favorites.includes(n) ? favorites.filter(x => x !== n) : [...favorites, n];
    save();
    render();
  });
}

$("search").oninput = render;
$("theme").onclick = () => {
  document.body.classList.toggle("dark");
  let dark = document.body.classList.contains("dark");
  $("theme").textContent = dark ? "☀️ Theme" : "🌙 Theme";
  localStorage.setItem("atTheme", dark ? "dark" : "light");
};
if (localStorage.getItem("atTheme") === "dark") $("theme").click();

$("back").onclick = () => {
  $("workspace").classList.remove("show");
  $("catalog").classList.remove("hidden");
  render();
};

function field(label, id, type = "text", placeholder = "") {
  return `<div class="field"><label>${label}</label><input id="${id}" type="${type}" placeholder="${placeholder}"></div>`;
}
function area(label, id, placeholder = "Enter text here...") {
  return `<div class="field"><label>${label}</label><textarea id="${id}" placeholder="${placeholder}"></textarea></div>`;
}
function select(label, id, options) {
  return `<div class="field"><label>${label}</label><select id="${id}">${options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select></div>`;
}
function n(id) { return Number($(id).value); }
function v(id) { return $(id).value; }
function out(s) { $("output").classList.remove("hidden"); $("output").textContent = String(s); }

function act(label, fn) {
  let b = document.createElement("button");
  b.className = "btn primary";
  b.textContent = label;
  b.onclick = async () => {
    try { out(await fn()); }
    catch (e) { out("Please check your input and try again."); }
  };
  $("actions").append(b);
}

function openTool(name) {
  active = name;
  recent = [name, ...recent.filter(x => x !== name)].slice(0, 12);
  save();

  $("catalog").classList.add("hidden");
  $("workspace").classList.add("show");
  $("toolTitle").textContent = name;
  $("form").innerHTML = "";
  $("actions").innerHTML = "";
  $("preview").innerHTML = "";
  $("preview").classList.add("hidden");
  $("output").textContent = "";
  $("output").classList.add("hidden");

  if (window.ToolHandlers[name]) {
    window.ToolHandlers[name]();
  } else {
    // Paste your existing if/switch tool logic here
  }
}

render();
