function isAboutExtraShowing() {
    var extra = document.getElementById("aboutExtra");

    if (extra) {
        return extra.dataset.showing === "yes";
    }

    return false;
}

function updateAboutToggle() {
    var extra = document.getElementById("aboutExtra");
    var button = document.getElementById("aboutToggleButton");
    var isArabic = document.documentElement.lang === "ar";

    if (extra) {
        if (extra.dataset.showing === "yes") {
            extra.style.display = "block";
        } else {
            extra.style.display = "none";
        }
    }

    if (button) {
        if (isAboutExtraShowing()) {
            button.value = isArabic ? "إخفاء التفاصيل" : "Hide details";
        } else {
            button.value = isArabic ? "تفاصيل المشروع" : "Project details";
        }
    }
}

function toggleAboutText() {
    var extra = document.getElementById("aboutExtra");

    if (!extra) {
        return;
    }

    if (extra.dataset.showing === "yes") {
        extra.dataset.showing = "no";
    } else {
        extra.dataset.showing = "yes";
    }

    updateAboutToggle();
}

window.addEventListener("DOMContentLoaded", updateAboutToggle);



function updatePreview() {
    var image = document.getElementById("dynamicImage");
    var button = document.getElementById("changeImageButton");
    var state = document.getElementById("previewState");
    var isArabic = document.documentElement.lang === "ar";
    var cleaned = image.dataset.cleaned === "yes";

    image.src = cleaned ? "/cleaner/images/data-cleaned.svg?v=11" : "/cleaner/images/data-preview.svg?v=11";
    image.alt = cleaned
        ? (isArabic ? "بيانات بعد إزالة الصف الناقص والمكرر وتصحيح المسافات." : "Sample spreadsheet after removing the incomplete and duplicate rows and trimming spaces.")
        : (isArabic ? "بيانات تحتوي على مدينة مفقودة وصف مكرر ومسافات زائدة." : "Sample spreadsheet with a missing city, a duplicate row and extra spaces.");
    state.textContent = cleaned
        ? (isArabic ? "بعد التنظيف" : "After cleaning")
        : (isArabic ? "قبل التنظيف" : "Before cleaning");
    button.textContent = cleaned
        ? (isArabic ? "عرض البيانات الأصلية" : "Show original data")
        : (isArabic ? "عرض البيانات المنظفة" : "Show cleaned data");
}

function changeImage() {
    var image = document.getElementById("dynamicImage");
    image.dataset.cleaned = image.dataset.cleaned === "yes" ? "no" : "yes";
    updatePreview();
}
