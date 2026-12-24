
import { translations } from "./translations.js";

let currentLanguage = "ku";

window.addEventListener("languageChanged", function(event) {
    currentLanguage = event.detail;
});

export function showNotification(message, type = "info") {

    let container = document.getElementById("notifications-container");

    if (!container) {
        container = document.createElement("div");
        container.id = "notifications-container";
        document.body.appendChild(container);
    }

    const notification = document.createElement("div");

    notification.textContent = message;
    notification.className = `app-notification ${type}`;

    container.appendChild(notification);

    setTimeout(function() {
        notification.remove();
    }, 4000);
}

export function showConfirm(message, confirmText, cancelText) {

    return new Promise(function(resolve) {

        const overlay = document.createElement("div");
        overlay.className = "app-dialog-overlay";

        const dialog = document.createElement("div");
        dialog.className = "app-dialog";

        const messageText = document.createElement("p");
        const confirmButton = document.createElement("button");
        const cancelButton = document.createElement("button");

        function updateDialogLanguage() {
            const words = translations[currentLanguage];

            messageText.textContent =
                typeof message === "function" ? message(words) : message;

            confirmButton.textContent =
                confirmText || words.confirm;

            cancelButton.textContent =
                cancelText || words.cancel;
        }

        updateDialogLanguage();

        dialog.append(messageText, confirmButton, cancelButton);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);

        function closeDialog(result) {
            window.removeEventListener("languageChanged", updateDialogLanguage);
            overlay.remove();
            resolve(result);
        }

        window.addEventListener("languageChanged", updateDialogLanguage);

        confirmButton.addEventListener("click", function() {
            closeDialog(true);
        });

        cancelButton.addEventListener("click", function() {
            closeDialog(false);
        });

    });
}
