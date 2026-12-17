
function setText(id, english, arabic, isArabic) {
    var element = document.getElementById(id);

    if (element) {
        element.textContent = isArabic ? arabic : english;
    }
}

function setLanguage(lang) {
    var isArabic = lang === "ar";
    setText("skipLink", "Skip to content", "انتقل إلى المحتوى", isArabic);
    setText("legendMissing", "Missing value", "قيمة مفقودة", isArabic);
    setText("legendDuplicate", "Duplicate row", "صف مكرر", isArabic);
    setText("legendSpaces", "Extra spaces", "مسافات زائدة", isArabic);

    setText("privacyTitle", "File privacy", "خصوصية الملفات", isArabic);
    setText("privacyDescription", "Workbooks are processed in your browser. If you sign in, only file names, notes and cleaning counts are saved to your account.", "تتم معالجة الملفات في متصفحك. عند تسجيل الدخول، تُحفظ أسماء الملفات والملاحظات وعدد إجراءات التنظيف فقط في حسابك.", isArabic);
    setText("signupDescription", "Keep a history of your cleaning activity.", "احتفظ بسجل عمليات التنظيف.", isArabic);
    setText("exampleLabel", "Example preview", "معاينة توضيحية", isArabic);
    setText("exampleName", "Name", "الاسم", isArabic);
    setText("exampleCity", "City", "المدينة", isArabic);
    setText("exampleScore", "Score", "الدرجة", isArabic);
    setText("exampleNote", "Highlighted cells illustrate common data issues.", "توضح الخلايا الملونة مشاكل البيانات الشائعة.", isArabic);
    setText("missingDesc", "Find rows with blank cells.", "اكتشف الصفوف التي تحتوي على خلايا فارغة.", isArabic);
    setText("duplicateDesc", "Identify repeated records.", "حدد السجلات المكررة.", isArabic);
    setText("formatDesc", "Find inconsistent column data types.", "اكتشف أنواع البيانات غير المتناسقة في الأعمدة.", isArabic);
    setText("spacesDesc", "Find leading and trailing spaces in text.", "اكتشف المسافات الزائدة في بداية النص ونهايته.", isArabic);

    setText("fileHint", "Supported formats: .xlsx and .xls", "الصيغ المدعومة: .xlsx و .xls", isArabic);
    setText("uploadPrivacy", "Your file is processed in your browser.", "تتم معالجة ملفك داخل متصفحك.", isArabic);

    setText("workflowTitle", "How it works", "طريقة العمل", isArabic);
    setText("workflowStep1", "Upload", "رفع الملف", isArabic);
    setText("workflowDesc1", "Choose an Excel file and the issues you want to check.", "اختر ملف Excel والمشاكل التي تريد فحصها.", isArabic);
    setText("workflowStep2", "Review", "المراجعة", isArabic);
    setText("workflowDesc2", "Inspect the analysis and highlighted issues in the dataset preview.", "راجع التحليل والمشاكل المحددة في معاينة البيانات.", isArabic);
    setText("workflowStep3", "Clean", "التنظيف", isArabic);
    setText("workflowDesc3", "Download the corrected file. Sign in to keep a personal cleaning record.", "نزّل الملف المصحح وسجّل الدخول للاحتفاظ بسجل التنظيف.", isArabic);


    document.documentElement.lang = isArabic ? "ar" : "en";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    var select = document.getElementById("languageSelect");
    if (select) {
        select.value = isArabic ? "ar" : "en";
        select.setAttribute("aria-label", isArabic ? "اللغة" : "Language");
    }

    setText("mainTitle", "Smart Data Cleaner", "منظف البيانات الذكي", isArabic);

    setText("aboutLink", "About Project", "عن المشروع", isArabic);
    setText("recordsLink", "History", "السجل", isArabic);
    var accountLink = document.getElementById("loginLink");
    if (accountLink) renderAccountLink(accountLink);
    setText("uploadTitle", "Prepare your file", "تجهيز الملف", isArabic);
    setText("fileLabel", "Excel file", "اختر ملف Excel:", isArabic);
    setText("checkTitle", "Checks to run", "اختر المشاكل التي تريد فحصها:", isArabic);
    setText("aboutTitle", "Clean your Excel data.", "نظّف بيانات Excel.", isArabic);
    setText("aboutText",
        "Check an Excel file for data quality issues and download a corrected copy.",
        "افحص ملف Excel بحثاً عن مشاكل جودة البيانات ثم نزّل نسخة مصححة.",
        isArabic);

    setText("homeLink", "Clean data", "تنظيف البيانات", isArabic);
    setText("resultsTitle", "Review results", "نتائج التحليل", isArabic);

    setText("loginTitle", "Sign in", "تسجيل الدخول", isArabic);
    setText("signupTitle", "Create account", "إنشاء حساب جديد", isArabic);
    setText("emailLabel", "Email", "البريد الإلكتروني:", isArabic);
    setText("passwordLabel", "Password", "كلمة المرور:", isArabic);
    setText("nameLabel", "Full name", "الاسم الكامل:", isArabic);
    setText("confirmLabel", "Confirm password", "تأكيد كلمة المرور:", isArabic);
    setText("signupLoginLink", "Sign in", "تسجيل الدخول", isArabic);
    setText("noAccountText", "Don't have an account?", "ليس لديك حساب؟", isArabic);
    setText("haveAccountText", "Already have an account?", "لديك حساب بالفعل؟", isArabic);
    setText("signupLink", "Create account", "إنشاء حساب", isArabic);
    setText("aboutPageLink", "About", "عن المشروع", isArabic);

    setText("aboutPageTitle", "About", "عن المشروع", isArabic);
    setText("aboutPara1",
        "A CPIS 358 student project for improving the quality of Excel data.",
        "مشروع طلابي لمقرر CPIS 358 لتحسين جودة بيانات Excel.",
        isArabic);

    setText("aboutExtra",
        "Built using HTML, CSS, JavaScript, ASP.NET Core MVC and SQLite. The application uses cookies for language preferences and authentication.",
        "تم تطوير المشروع باستخدام HTML و CSS و JavaScript و ASP.NET Core MVC و SQLite. يستخدم التطبيق ملفات تعريف الارتباط للغة والمصادقة.",
        isArabic);

    var loginButton = document.getElementById("loginButton");
    if (loginButton) {
        loginButton.value = isArabic ? "تسجيل الدخول" : "Sign in";
    }

    var signupButton = document.getElementById("signupButton");
    if (signupButton) {
        signupButton.value = isArabic ? "إنشاء حساب" : "Create account";
    }

    var emailInput = document.getElementById("email");
    if (emailInput) {
        emailInput.placeholder = isArabic ? "أدخل بريدك الإلكتروني" : "Enter your email";
    }

    var passwordInput = document.getElementById("password");
    if (passwordInput) {
        passwordInput.placeholder = isArabic ? "أدخل كلمة المرور" : "Enter your password";
    }

    var confirmInput = document.getElementById("confirmPassword");
    if (confirmInput) {
        confirmInput.placeholder = isArabic ? "أعد إدخال كلمة المرور" : "Re-enter your password";
    }

    if (document.getElementById("loginTitle")) {
        document.title = isArabic ? "تسجيل الدخول - منظف البيانات الذكي" : "Sign in - Smart Data Cleaner";
    }

    if (document.getElementById("signupTitle")) {
        document.title = isArabic ? "إنشاء حساب - منظف البيانات الذكي" : "Create account - Smart Data Cleaner";
    }

    if (document.getElementById("aboutPageTitle")) {
        document.title = isArabic ? "من نحن - منظف البيانات الذكي" : "About - Smart Data Cleaner";
    }

    if (typeof refreshWarnings === "function") {
        refreshWarnings();
    }

    if (typeof updateAboutToggle === "function") {
        updateAboutToggle();
    }

    setText("imageTitle", "Before and after cleaning", "قبل التنظيف وبعده", isArabic);
    if (typeof updatePreview === "function") {
        updatePreview();
    }

var fileNameElement = document.getElementById("fileName");

if (fileNameElement) {
    var savedFileName = sessionStorage.getItem("uploadedFileName") || "—";

    if (isArabic) {
        fileNameElement.textContent = "اسم الملف: " + savedFileName;
    } else {
        fileNameElement.textContent = "File name: " + savedFileName;
    }
}    setText("summaryTitle", "File overview", "ملخص البيانات", isArabic);

    var rowsLabel = document.getElementById("rowsLabel");
    var columnsLabel = document.getElementById("columnsLabel");

    if (rowsLabel && columnsLabel) {
        var rows = sessionStorage.getItem("totalRows") || "0";
        var columns = sessionStorage.getItem("totalColumns") || "0";

        rowsLabel.textContent =
            (isArabic ? "عدد الصفوف: " : "Total Rows: ") + rows;

        columnsLabel.textContent =
            (isArabic ? "عدد الأعمدة: " : "Total Columns: ") + columns;
    }

    setText("issuesTitle", "Detected issues", "المشاكل المكتشفة", isArabic);
    setText("issueType", "Issue", "نوع المشكلة", isArabic);
    setText("countTitle", "Count", "العدد", isArabic);

    setText("missingLabel", "Missing values", "القيم المفقودة", isArabic);
    setText("duplicateLabel", "Duplicate rows", "الصفوف المكررة", isArabic);
    setText("formatLabel", "Mixed data types", "أنواع بيانات غير متناسقة", isArabic);
    setText("spacesLabel", "Extra spaces", "المسافات الزائدة", isArabic);

    var analyzeButton = document.getElementById("analyzeButton");
    if (analyzeButton) {
        analyzeButton.value = isArabic ? "تحليل البيانات" : "Analyze file";
    }

    var cleanButton = document.getElementById("cleanButton");
    if (cleanButton) {
        cleanButton.value = isArabic ? "تنظيف وتنزيل" : "Clean & download";
    }

    var details = document.getElementById("detailsSection");
    var detailsButton = document.getElementById("detailsButton");


    if (details && detailsButton) {
        if (details.style.display === "none") {
            detailsButton.textContent = isArabic ? "إظهار التفاصيل" : "Show Details";
        } else {
            detailsButton.textContent = isArabic ? "إخفاء التفاصيل" : "Hide Details";
        }
    }

    var statusMessage = document.getElementById("statusMessage");

    if (statusMessage && statusMessage.dataset.cleaned === "yes") {
        var missing = statusMessage.dataset.missing;
        var duplicates = statusMessage.dataset.duplicates;
        var formatting = statusMessage.dataset.formatting;
        var spaces = statusMessage.dataset.spaces;

        if (isArabic) {
            statusMessage.textContent =
                "تم تجهيز الملف | الصفوف ذات القيم المفقودة المحذوفة: " +
                missing +
                " | الصفوف المكررة المحذوفة: " +
                duplicates +
                " | مشاكل نوع البيانات المعالجة: " +
                formatting +
                " | الخلايا التي تم تنظيف مسافاتها: " +
                spaces;
        } else {
            statusMessage.textContent =
                "File prepared | Missing rows removed: " +
                missing +
                " | Duplicates removed: " +
                duplicates +
                " | Type issues handled: " +
                formatting +
                " | Spaces cleaned: " +
                spaces;
        }
    }


    var uploadError = document.getElementById("errorMessage");
    if (uploadError && uploadError.dataset.message && typeof showError === "function")
        showError(uploadError.dataset.message);
    if (typeof showAuthFeedback === "function") showAuthFeedback();

    sessionStorage.setItem("siteLanguage", document.documentElement.lang);
    document.dispatchEvent(new Event("siteLanguageChanged"));
}

// The server cookie is authoritative; sessionStorage only avoids a startup flash.
var languageRevision = 0;
var savingLanguage = false;

async function saveLanguage(language) {
    if ((language !== "ar" && language !== "en") || savingLanguage || document.documentElement.classList.contains("language-pending")) return;
    var select = document.getElementById("languageSelect");
    var previous = document.documentElement.lang;
    languageRevision++;
    savingLanguage = true;
    if (select) select.disabled = true;
    try {
        var response = await fetch("/Preferences/Language", {
            method: "POST",
            body: new URLSearchParams({ language: language }),
            keepalive: true
        });
        if (!response.ok) throw new Error("Could not save language");
        setLanguage(language);
    } catch (error) {
        setLanguage(previous);
    } finally {
        savingLanguage = false;
        if (select) select.disabled = false;
    }
}

function changeLanguage() {
    return saveLanguage(document.documentElement.lang === "ar" ? "en" : "ar");
}

function changeLanguageFromSelect() {
    var select = document.getElementById("languageSelect");
    if (select) return saveLanguage(select.value);
}

// Do not render the English markup while the saved language is being resolved.
async function applySavedLanguage(initial) {
    if (savingLanguage) return;
    var revision = ++languageRevision;
    var controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 1500);
    var language = sessionStorage.getItem("siteLanguage") === "ar" ? "ar" : "en";
    try {
        var response = await fetch("/Preferences/Language", {
            cache: "no-store",
            signal: controller.signal
        });
        if (response.ok) language = (await response.text()) === "ar" ? "ar" : "en";
    } catch (error) {
        // Fall back to the last known preference when the server is unavailable.
    } finally {
        clearTimeout(timeout);
        if (revision === languageRevision && !savingLanguage) {
            if (initial || language !== document.documentElement.lang)
                setLanguage(language);
        }

    }
}

window.addEventListener("pageshow", function (event) {
    if (event.persisted) applySavedLanguage(false);
});
document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" &&
        !document.documentElement.classList.contains("language-pending"))
        applySavedLanguage(false);
});

// Never assume that an unresolved account is signed out.
function renderAccountLink(link) {
    var ar = document.documentElement.lang === "ar";
    if (link.dataset.signedIn === "yes") {
        link.textContent = link.dataset.name || (ar ? "الحساب" : "Account");
        link.href = "/Account/Welcome";
    } else if (link.dataset.signedIn === "no") {
        link.textContent = ar ? "تسجيل الدخول" : "Sign in";
        link.href = "/cleaner/login.html";
    } else {
        link.textContent = ar ? "الحساب" : "Account";
        link.href = "/Account/Welcome";
    }
}

var accountRequest = null;
function refreshAccountLink() {
    var link = document.getElementById("loginLink");
    if (!link) return Promise.resolve();
    if (accountRequest) return accountRequest;
    accountRequest = (async function () {
        var controller = new AbortController();
        var timeout = setTimeout(function () { controller.abort(); }, 1500);
        try {
            var response = await fetch("/Account/Status", {
                cache: "no-store",
                signal: controller.signal
            });
            if (!response.ok) throw new Error("Account status unavailable");
            var account = await response.json();
            link.dataset.signedIn = account.signedIn ? "yes" : "no";
            link.dataset.name = account.name || "";
        } catch (error) {
            // Preserve a known account state, or show a neutral Account link.
            // The protected route still checks the authentication cookie.
        } finally {
            clearTimeout(timeout);
            renderAccountLink(link);
            link.removeAttribute("data-account-pending");
        }
    })().finally(function () { accountRequest = null; });
    return accountRequest;
}

window.addEventListener("pageshow", function (event) {
    if (event.persisted) refreshAccountLink();
});
document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" &&
        !document.documentElement.classList.contains("language-pending"))
        refreshAccountLink();
});

// Resolve language and identity together, before revealing the page.
Promise.allSettled([applySavedLanguage(true), refreshAccountLink()]).then(function () {
    document.documentElement.classList.remove("language-pending");
});
