"use strict";

const installButton = document.getElementById("install-app");
const installStatus = document.getElementById("install-status");
let installPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  if (installStatus) installStatus.textContent = "تمت إضافة المؤقت للشاشة الرئيسية.";
});

if (installButton) {
  installButton.addEventListener("click", async (event) => {
    if (installPrompt) {
      event.preventDefault();
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      installPrompt = null;
      if (installStatus) {
        installStatus.textContent = choice.outcome === "accepted"
          ? "تمت إضافة المؤقت للشاشة الرئيسية."
          : "يمكنك المحاولة من قائمة المتصفح.";
      }
      return;
    }

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/.test(navigator.userAgent);

    if (isAndroid) {
      event.preventDefault();
      if (installStatus) {
        installStatus.textContent = "من قائمة المتصفح (⋮) اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».";
      }
      return;
    }

    if (isIOS && navigator.share) {
      event.preventDefault();
      try {
        await navigator.share({
          title: "GRAM Timer",
          text: "أضف مؤقت الراحة للشاشة الرئيسية.",
          url: installButton.href
        });
        if (installStatus) installStatus.textContent = "اختر «إضافة إلى الشاشة الرئيسية».";
      } catch (error) {
        if (error.name !== "AbortError" && installStatus) {
          installStatus.textContent = "من Safari اختر مشاركة ثم «إضافة إلى الشاشة الرئيسية».";
        }
      }
    }
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("تعذر تسجيل خدمة المؤقت:", error);
    });
  });
}
