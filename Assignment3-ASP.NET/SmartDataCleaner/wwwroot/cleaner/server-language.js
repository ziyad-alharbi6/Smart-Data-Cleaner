// MVC pages are already translated by the server cookie.
sessionStorage.setItem("siteLanguage", document.documentElement.lang);
var serverLanguageSaving = false;

async function changePageLanguage(language) {
    if (serverLanguageSaving || (language !== "ar" && language !== "en")) return;
    var select = document.querySelector(".language-select");
    var errorMessage = document.getElementById("preferenceError");
    serverLanguageSaving = true;
    if (select) select.disabled = true;
    if (errorMessage) errorMessage.hidden = true;
    try {
        var response = await fetch("/Preferences/Language", {
            method: "POST",
            body: new URLSearchParams({ language: language }),
            keepalive: true
        });
        if (!response.ok) throw new Error("Could not save language");
        sessionStorage.setItem("siteLanguage", language);
        location.reload();
    } catch (error) {
        if (select) {
            select.value = document.documentElement.lang;
            select.disabled = false;
        }
        if (errorMessage) errorMessage.hidden = false;
        serverLanguageSaving = false;
    }
}

// A restored back/forward page may have been rendered in the old language.
async function refreshServerLanguage() {
    if (serverLanguageSaving) return;
    try {
        var response = await fetch("/Preferences/Language", { cache: "no-store" });
        var language = await response.text();
        if (response.ok && !serverLanguageSaving &&
            (language === "ar" ? "ar" : "en") !== document.documentElement.lang) {
            location.reload();
        }
    } catch (error) {}
}

window.addEventListener("pageshow", function (event) {
    if (event.persisted) refreshServerLanguage();
});
document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") refreshServerLanguage();
});
