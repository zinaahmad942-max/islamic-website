// -----------------------------
// GLOBAL VARIABLES
// -----------------------------

let currentLang = "en"; // "en" = English, "ku" = Kurdish/Arabic
let duaIndex = 0;
let verseIndex = 0;

// -----------------------------
// COUNTDOWN TIMER (Home Page)
// -----------------------------
function updateCountdown() {
    let now = new Date();
    // Example Iftar time in Erbil
    let iftarTime = new Date();
    iftarTime.setHours(17); // 5:00 PM
    iftarTime.setMinutes(50);
    iftarTime.setSeconds(0);

    let diff = iftarTime - now;

    if (diff < 0) {
        if (document.getElementById("countdown"))
            document.getElementById("countdown").innerText = currentLang === "en" ? "Iftar Time! 🌙" : "کاتی ئیفتار! 🌙";
        return;
    }

    let hours = Math.floor(diff / (1000 * 60 * 60));
    let minutes = Math.floor((diff / (1000 * 60)) % 60);
    let seconds = Math.floor((diff / 1000) % 60);

    if (document.getElementById("countdown"))
        document.getElementById("countdown").innerText = hours + "h " + minutes + "m " + seconds + "s";
}

setInterval(updateCountdown, 1000);
updateCountdown();

// -----------------------------
// GOOD DEEDS TRACKER
// -----------------------------
function checkDeeds() {
    let checkboxes = document.querySelectorAll('#deedsForm input[type="checkbox"]');
    let score = 0;

    checkboxes.forEach((box) => {
        if (box.checked) score++;
    });

    let result = document.getElementById("result");
    if (!result) return;

    if (currentLang === "en") {
        if (score === 5) result.innerText = "MashaAllah! Perfect day 🌟🌙";
        else if (score >= 3) result.innerText = "Good job! Keep improving 💛";
        else if (score >= 1) result.innerText = "You can do better tomorrow 🤍";
        else result.innerText = "Start fresh and make intention 🌙";
    } else {
        if (score === 5) result.innerText = "ماشاءالله! ڕۆژی تەواو 🌟🌙";
        else if (score >= 3) result.innerText = "باشە! هەوڵ بدە کە باشتر بکەیت 💛";
        else if (score >= 1) result.innerText = "دەتوانیت باشتر بکەیت  بەیانی 🤍";
        else result.innerText = "دووبارە دەست پێ بکە و نیەتت چاک بکە  🌙";
    }
}

// -----------------------------
// DUAS & QURAN VERSES
// -----------------------------

let duas_en = [
    "O Allah, You are Forgiving and love forgiveness, so forgive me.",
    "Our Lord, give us good in this world and good in the Hereafter.",
    "O Allah, I ask You for Paradise."
];

let duas_ar = [
    "اللهم إنك عفو تحب العفو فاعفُ عني",
    "ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة",
    "اللهم إني أسألك الجنة"
];

let verses_en = [
    "Indeed, with hardship comes ease. (94:6)",
    "Allah does not burden a soul beyond that it can bear. (2:286)",
    "So remember Me; I will remember you. (2:152)"
];

let verses_ar = [
    "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
    "لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    "فَاذْكُرُونِي أَذْكُرْكُمْ"
];

function nextDua() {
    duaIndex++;
    if (duaIndex >= duas_en.length) duaIndex = 0;

    if (document.getElementById("duaText")) {
        document.getElementById("duaText").innerText =
            currentLang === "en" ? duas_en[duaIndex] : duas_ar[duaIndex];
    }
}

function nextVerse() {
    verseIndex++;
    if (verseIndex >= verses_en.length) verseIndex = 0;

    if (document.getElementById("verseText")) {
        document.getElementById("verseText").innerText =
            currentLang === "en" ? verses_en[verseIndex] : verses_ar[verseIndex];
    }
}

// -----------------------------
// LANGUAGE SWITCHER
// -----------------------------

function toggleLanguage() {
    currentLang = currentLang === "en" ? "ku" : "en";
    updateLanguage();
}

function updateLanguage() {
    // Home Page Titles
    if (document.getElementById("homeTitle"))
        document.getElementById("homeTitle").innerText =
            currentLang === "en" ? "🌙 Ramadan Kareem" : "🌙 ڕەمەزان پیرۆز";

    if (document.getElementById("countdownLabel"))
        document.getElementById("countdownLabel").innerText =currentLang === "en" ? "Countdown to Iftar" : "کاتی ماوە بۆ بەربانگ";

    // Good Deeds Titles
    if (document.getElementById("deedsTitle"))
        document.getElementById("deedsTitle").innerText =
            currentLang === "en" ? "🌙 Ramadan Good Deeds Tracker" : "🌙 پێشبینی کردارە خێرەکان";

    // Good Deeds Labels
    if (document.getElementById("l1"))
        document.getElementById("l1").innerHTML =
            '<input type="checkbox">' +
            (currentLang === "en" ? "I prayed all 5 prayers" : "نوێژەکانم ئەنجام داوە");

    if (document.getElementById("l2"))
        document.getElementById("l2").innerHTML =
            '<input type="checkbox">' + (currentLang === "en" ? "I fasted today" : "ئەمڕۆ بە ڕۆژوو بووم");

    if (document.getElementById("l3"))
        document.getElementById("l3").innerHTML =
            '<input type="checkbox">' + (currentLang === "en" ? "I read Quran" : "قورئانم خوێند");

    if (document.getElementById("l4"))
        document.getElementById("l4").innerHTML =
            '<input type="checkbox">' + (currentLang === "en" ? "I gave charity" :"خێرم ئەنجام داوە");
    if (document.getElementById("l5"))
        document.getElementById("l5").innerHTML =
            '<input type="checkbox">' + (currentLang === "en" ? "I helped someone" : "یارمەتی کەسێکم دا");

    // Daily Dua Title
    if (document.getElementById("duaTitle"))
        document.getElementById("duaTitle").innerText =
            currentLang === "en" ? "🌙 Daily Dua" : "🌙 دوعای ڕۆژانە";

    // Dua Text
    if (document.getElementById("duaText"))
        document.getElementById("duaText").innerText =
            currentLang === "en" ? duas_en[duaIndex] : duas_ar[duaIndex];

    // Quran Title
    if (document.getElementById("quranTitle"))
        document.getElementById("quranTitle").innerText =
            currentLang === "en" ? "📖 Quran Verse" : "📖 ئایەتی قورئان";

    // Quran Verse Text
    if (document.getElementById("verseText"))
        document.getElementById("verseText").innerText =
            currentLang === "en" ? verses_en[verseIndex] : verses_ar[verseIndex];
}

// -----------------------------
// INITIALIZE
// -----------------------------
window.onload = function () {
    // Set first dua & verse
    if (document.getElementById("duaText")) document.getElementById("duaText").innerText = duas_en[0];
    if (document.getElementById("verseText")) document.getElementById("verseText").innerText = verses_en[0];
    // Update countdown immediately
    updateCountdown();
};