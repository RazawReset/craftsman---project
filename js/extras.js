// ===== CHANGE THESE TWO =====
const MY_WHATSAPP = "9647XXXXXXXXX";        // 964 + your number without the first 0
const MY_EMAIL = "YOUR_EMAIL@example.com";

import { showNotification } from "./notifications.js";

const TEXT = {
    ku: { about: "وەستا و کرێکار لە نزیک خۆت بدۆزەرەوە", contact: "پەیوەندیمان پێوە بکە", email: "ئیمەیڵ", share: "ماڵپەڕەکە هاوبەش بکە", install: "ئەپەکە دابمەزرێنە", copied: "لینکەکە کۆپی کرا" },
    ar: { about: "اعثر على حرفي أو عامل بالقرب منك", contact: "تواصل معنا", email: "البريد الإلكتروني", share: "شارك الموقع", install: "ثبّت التطبيق", copied: "تم نسخ الرابط" },
    en: { about: "Find a craftsman or worker near you", contact: "Contact us", email: "Email", share: "Share this website", install: "Install the app", copied: "Link copied" }
};

const footer = document.createElement("footer");
footer.className = "app-footer";
footer.innerHTML = `
    <p data-f="about"></p>
    <strong data-f="contact"></strong>
    <div>
        <a href="https://wa.me/${MY_WHATSAPP}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="mailto:${MY_EMAIL}" data-f="email"></a>
        <button type="button" id="share-site-btn" data-f="share"></button>
        <button type="button" id="install-btn" data-f="install" hidden></button>
    </div>`;
document.body.append(footer);

function setLanguage(lang) {
    footer.querySelectorAll("[data-f]").forEach(el => el.textContent = TEXT[lang][el.dataset.f]);
}
setLanguage(document.documentElement.lang || "ku");
window.addEventListener("languageChanged", e => setLanguage(e.detail));

// Share a link (used for the website and for profiles)
export async function shareLink(title, url) {
    try {
        if (navigator.share) {
            await navigator.share({ title, url });
        } else {
            await navigator.clipboard.writeText(url);
            showNotification(TEXT[document.documentElement.lang].copied, "success");
        }
    } catch (error) {
        if (error.name !== "AbortError") console.error(error);
    }
}

document.getElementById("share-site-btn").addEventListener("click", () =>
    shareLink(TEXT[document.documentElement.lang].about, location.origin + location.pathname));

// Install button (Android and computer)
let installEvent;
const installButton = document.getElementById("install-btn");

window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installEvent = event;
    installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
    await installEvent.prompt();
    installButton.hidden = true;
});

// Remove ?profile=... when going back to search
document.getElementById("back-to-search-btn").addEventListener("click", () =>
    history.replaceState(null, "", location.pathname));

if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");


// Show / hide password
document.querySelectorAll('input[type="password"]').forEach(input => {
    const eye = document.createElement("button");
    eye.type = "button";
    eye.textContent = "👁️";
    eye.setAttribute("aria-label", "Show password");
    input.after(eye);

    eye.addEventListener("click", () => {
        input.type = input.type === "password" ? "text" : "password";
    });
});