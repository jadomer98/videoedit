// Editnow Pro: the classic view gets the app name and a way back to the new view (the new view draws its own brand).
(() => {
  const NAME = "Editnow Pro";
  const en = document.documentElement.lang === "en";
  function put() {
    if (document.documentElement.dataset.view === "editnow") return;
    const c = document.querySelector(".hd .hd-center");
    if (!c || c.querySelector(".studio-brand")) return;
    const b = document.createElement("span");
    b.className = "studio-brand";
    b.textContent = NAME;
    c.prepend(b);
    const back = document.createElement("button");
    back.type = "button";
    back.className = "studio-newview";
    back.textContent = en ? "New view" : "الشكل الجديد";
    back.addEventListener("click", () => {
      try { localStorage.setItem("editnow.view", "editnow"); } catch {}
      location.reload();
    });
    c.prepend(back);
  }
  put();
  new MutationObserver(put).observe(document.documentElement, { childList: true, subtree: true });
})();
