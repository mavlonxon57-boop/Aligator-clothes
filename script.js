// marquee text
var words = ["NEW STYLE","MEN’S WEAR","NAMANGAN","OPEN UNTIL 00:00","ALIGATOR"];
var m = document.getElementById("marq"), html = "";
for (var i = 0; i < 8; i++) words.forEach(function(w){ html += "<span>" + w + "</span>"; });
m.innerHTML = html;

// mobile menu
var burger = document.querySelector(".burger"), menu = document.getElementById("menu");
burger.addEventListener("click", function(){
  var open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", function(e){ if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

// collection filter
var tabs = document.querySelectorAll(".tab"), items = document.querySelectorAll(".item");
tabs.forEach(function(t){
  t.addEventListener("click", function(){
    tabs.forEach(function(x){ x.setAttribute("aria-pressed", x === t); });
    items.forEach(function(it){ it.hidden = t.dataset.f !== "all" && it.dataset.c !== t.dataset.f; });
  });
});
document.getElementById("yr").textContent = new Date().getFullYear();
