// 1. تبديل الوضع الداكن/الفاتح
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeBtn.innerHTML = isLight ? '🌙' : '☀️';
});

// 2. نظام الترجمة (AR/EN)
const langBtn = document.getElementById('lang-toggle');
let currentLang = 'ar';

const translations = {
    ar: {
        'nav-home': 'الرئيسية', 'nav-cats': 'الأقسام', 'nav-community': 'المجتمع',
        'hero-label': 'نادي السيدات الراقي', 'hero-title': 'استثماري في جمالكِ الذاتي',
        'hero-desc': 'دليلكِ الشامل للعناية بالشعر والبشرة بلمسة فخامة.',
        'hero-btn': 'اكتشفي الأسرار', 'sec-title': 'موسوعة العناية',
        'footer-text': '© 2025 L\'ÉCLAT - لكل امرأة تقدر قيمتها'
    },
    en: {
        'nav-home': 'Home', 'nav-cats': 'Categories', 'nav-community': 'Community',
        'hero-label': 'Elite Ladies Club', 'hero-title': 'Invest In Your Self-Beauty',
        'hero-desc': 'Your comprehensive guide for hair and skin care with a touch of luxury.',
        'hero-btn': 'Discover Secrets', 'sec-title': 'Care Encyclopedia',
        'footer-text': '© 2025 L\'ÉCLAT - For every woman who knows her value'
    }
};

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    langBtn.innerText = currentLang === 'ar' ? 'EN' : 'AR';
    
    // تحديث الاتجاه واللغة
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;

    // تحديث النصوص
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[currentLang][key]) {
            // التعامل مع الروابط داخل القائمة
            if (element.tagName === 'LI' && element.querySelector('a')) {
                element.querySelector('a').innerText = translations[currentLang][key];
            } else {
                element.innerText = translations[currentLang][key];
            }
        }
    });
});