const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function runSearch() {
  const value = searchInput.value.trim();
  if (!value) {
    showToast("Іздеу үшін сөз жазыңыз.");
    searchInput.focus();
    return;
  }
  showToast(`«${value}» бойынша іздеу бөлімі әзірленіп жатыр.`);
}

searchBtn.addEventListener("click", runSearch);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") runSearch();
});

document.getElementById("loginBtn").addEventListener("click", () => {
  showToast("Жеке кабинетке кіру жақында қосылады.");
});

document.querySelectorAll(".tile, .link-pills a, .feature-link").forEach(link => {
  link.addEventListener("click", event => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      const target = document.querySelector(href);
      if (!target || target === link) {
        event.preventDefault();
        showToast("Бұл бөлім жақында іске қосылады.");
      }
    }
  });
});
