
document.addEventListener("DOMContentLoaded", async function () {
    const form = document.querySelector(
        'form[action="/Account/Login"], form[action="/Account/Register"]'
    );

    if (!form) return;

    const submitButton = form.querySelector('[type="submit"]');

    if (submitButton) {
        submitButton.disabled = true;
    }

    try {
        const response = await fetch("/Account/AntiForgeryToken", {
            credentials: "same-origin",
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Token request failed");
        }

        const data = await response.json();

        const input = document.createElement("input");
        input.type = "hidden";
        input.name = "__RequestVerificationToken";
        input.value = data.token;

        form.appendChild(input);

        if (submitButton) {
            submitButton.disabled = false;
        }

    } catch (error) {
        console.error("Unable to prepare form security.");

        const message = document.createElement("p");
        message.textContent = document.documentElement.lang === "ar"
            ? "تعذر تجهيز النموذج. أعد تحميل الصفحة."
            : "Unable to load the form. Please refresh the page.";
        message.className = "form-feedback is-error";
        message.setAttribute("role", "alert");

        form.appendChild(message);
    }
});
