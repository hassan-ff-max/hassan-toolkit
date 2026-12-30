/* HASSAN TOOLKIT PWA INSTALL SUPPORT */
(() => {
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js").catch(err => {
        console.warn("Service worker registration failed:", err);
      });
    });
  }

  let installPrompt = null;
  const bar = document.createElement("div");
  bar.className = "pwa-install-bar";
  bar.innerHTML = `
    <div class="pwa-install-copy">
      <strong>Install HASSAN TOOLKIT</strong>
      Add the toolkit to your home screen for quick access.
    </div>
    <div class="pwa-install-actions">
      <button type="button" class="pwa-install-btn">Install</button>
      <button type="button" class="pwa-dismiss" aria-label="Dismiss">×</button>
    </div>`;
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(bar));

  const showBar = () => bar.classList.add("visible");
  const hideBar = () => bar.classList.remove("visible");

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    showBar();
  });

  bar.querySelector(".pwa-install-btn").addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    hideBar();
  });

  bar.querySelector(".pwa-dismiss").addEventListener("click", hideBar);

  window.addEventListener("appinstalled", () => {
    hideBar();
    installPrompt = null;
  });
})();
