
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
    setText("privacyDescription", "Workbooks are processed in your browser. This online demo does not save files or cleaning history to a server.", "تتم معالجة الملفات في متصفحك. لا تحفظ النسخة التجريبية الملفات أو سجل التنظيف على خادم.", isArabic);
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
    setText("workflowDesc3", "Download the corrected file. Saved cleaning history is available in the full ASP.NET project.", "نزّل الملف المصحح. يتوفر سجل التنظيف في مشروع ASP.NET الكامل.", isArabic);


    document.documentElement.lang = isArabic ? "ar" : "en";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    var select = document.getElementById("languageSelect");
    if (select) {
        select.value = isArabic ? "ar" : "en";
        select.setAttribute("aria-label", isArabic ? "اللغة" : "Language");
    }

    setText("mainTitle", "Smart Data Cleaner", "منظف البيانات الذكي", isArabic);

    setText("aboutLink", "About Project", "عن المشروع", isArabic);
    setText("recordsLink", "Full project", "المشروع الكامل", isArabic);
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
        "The full project uses HTML, CSS, JavaScript, ASP.NET Core MVC and SQLite. This online demo runs in the browser and keeps the language preference in your browser.",
        "يستخدم المشروع الكامل HTML و CSS و JavaScript و ASP.NET Core MVC و SQLite. تعمل النسخة التجريبية في المتصفح وتحفظ تفضيل اللغة في متصفحك.",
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

    setText("demoNotice", "Online demo: Excel cleaning works here. Accounts and saved history are available in the full ASP.NET project.", "نسخة تجريبية: يمكنك تنظيف ملفات Excel هنا. الحسابات وسجل التنظيف متاحة في مشروع ASP.NET الكامل.", isArabic);
    setText("historyStatus", "This online demo does not save cleaning history. Use the full ASP.NET project to save records.", "لا تحفظ النسخة التجريبية سجل التنظيف. استخدم مشروع ASP.NET الكامل لحفظ السجلات.", isArabic);
    setText("fullProjectTitle", "Full ASP.NET project", "مشروع ASP.NET الكامل", isArabic);
    setText("fullProjectText", "GitHub Pages hosts the online demo. Excel analysis and cleaning work here, but accounts, database records and saved history need the ASP.NET server.", "تستضيف GitHub Pages النسخة التجريبية. يعمل تحليل وتنظيف Excel هنا، لكن الحسابات والسجلات تحتاج إلى خادم ASP.NET.", isArabic);
    setText("fullProjectInstructions", "To use the full application, open the project in the repository and run it locally with ASP.NET Core.", "لاستخدام التطبيق الكامل، افتح المشروع في المستودع وشغّله محلياً باستخدام ASP.NET Core.", isArabic);
    setText("projectRepository", "View full project", "عرض المشروع الكامل", isArabic);
    setText("returnToDemo", "Return to Excel cleaning", "العودة إلى تنظيف Excel", isArabic);
    if (document.getElementById("fullProjectTitle"))
        document.title = isArabic ? "المشروع الكامل - منظف البيانات الذكي" : "Full project - Smart Data Cleaner";
    try { localStorage.setItem("smartDataCleanerPagesLanguage", document.documentElement.lang); } catch (error) {}
    document.dispatchEvent(new Event("siteLanguageChanged"));
}

// This static demo keeps the language preference in the browser.
function applySavedLanguage() {
    var language = "en";
    try { language = localStorage.getItem("smartDataCleanerPagesLanguage") === "ar" ? "ar" : "en"; } catch (error) {}
    setLanguage(language);
    document.documentElement.classList.remove("language-pending");
}
function changeLanguageFromSelect() {
    var select = document.getElementById("languageSelect");
    if (select) setLanguage(select.value === "ar" ? "ar" : "en");
}
window.addEventListener("pageshow", function (event) {
    if (event.persisted) applySavedLanguage();
});
window.addEventListener("storage", function (event) {
    if (event.key === "smartDataCleanerPagesLanguage") applySavedLanguage();
});
applySavedLanguage();
