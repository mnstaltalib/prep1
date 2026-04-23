// =========================================================
// ملف: data/library.js
// قسم: المكتبة الرقمية (تحديث شامل)
// =========================================================

// التأكد من تهيئة قاعدة البيانات
window.DB = window.DB || { bank: [], exams: [], library: [], files: {}, capsule: {} };

// إضافة الملفات إلى المكتبة بتنسيقها الجديد
window.DB.library.push(
    { 
        id: 'lib_ar_01', 
        subject: 'arabic', 
        title: 'ملخص الاضواء - لغة عربية - الترم الثاني', 
        url: 'https://drive.google.com/file/d/1s_hL7fmK6HWfwMuXcKFcSS0LA_Q9boJJ/view' 
    },
    { 
        id: 'lib_sc_01', 
        subject: 'science', 
        title: 'ملخص الاضواء - علوم - الترم الثاني', 
        url: 'https://drive.google.com/file/d/13hnIYcOZKXNjzCT8Y2ZviVFfuEX2WYrY/view' 
    },
    { 
        id: 'lib_ma_01', 
        subject: 'math', 
        title: 'ملخص الاضواء - رياضيات - الترم الثاني', 
        url: 'https://drive.google.com/file/d/1q1iKAecjQUJHNVnlxcfumueVyiguddrD/view' 
    },
    { 
        id: 'lib_so_01', 
        subject: 'social', 
        title: 'ملخص الاضواء - دراسات - الترم الثاني', 
        url: 'https://drive.google.com/file/d/1tASJtR6-eVtJAhPYYU9M525lTpwgjRj7/view' 
    },
    { 
        id: 'lib_en_01', 
        subject: 'english', 
        title: 'ملخص GEM - إنجليزي - الترم الثاني', 
        url: 'https://drive.google.com/file/d/1OQg0soA3nIplRIjzrp0AQIUB0zDeaee8/view' 
    }
);