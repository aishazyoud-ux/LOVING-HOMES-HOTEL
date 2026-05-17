// 1. كائن الترجمة الخاص بموقعك (إذا كنت تستخدمه يدوياً في مكان آخر)
const translations = {
    ar: {
        home: "الرئيسية",
        packages: "الباقات",
        contact: "تواصل معنا",
        explore: "استكشف الفندق",
        gallery: "المعرض"
    },
    en: {
        home: "Home",
        packages: "Packages",
        contact: "Contact",
        explore: "Explore Hotel",
        gallery: "Gallery"
    }
};

// 2. تهيئة أداة الترجمة الرسمية من جوجل (نظيفة وبدون تعقيدات)
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'ar',
        // يمكنك إبقاء اللغات مفتوحة أو تحديد لغات معينة عبر إلغاء التعليق أدناه:
        // includedLanguages: 'en,ko,es,de,fr,it,pt,tr,ru,zh-CN,fa,ja,hi,ur'
    }, 'google_translate_element');
}

// 3. الدالة السحرية للزر الذهبي: تُظهر وتُخفي شريط جوجل الرسمي
function toggleGoogleBar() {
    // إضافة أو إزالة الفئة التي تظهر الشريط في الـ CSS
    document.body.classList.toggle("show-translate-bar");
    
    // تمرير الصفحة للأعلى تلقائياً ليظهر شريط جوجل للمستخدم بوضوح في المقدمة
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 4. استدعاء سكربت جوجل الرسمي تلقائياً عند تحميل الصفحة
(function() {
    var gtScript = document.createElement('script');
    gtScript.type = 'text/javascript';
    gtScript.async = true; // مضاف لسرعة تحميل الصفحة
    gtScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(gtScript);
})();

// 5. دالة تبديل اللغات المحلية (إذا كنت تعتمد عليها بجانب جوجل)
function switchLanguage(lang){
    localStorage.setItem("lang", lang);
    location.reload();
}