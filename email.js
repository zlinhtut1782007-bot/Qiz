/* =====================================
   EMAILJS SETTINGS
===================================== */

const EMAILJS_PUBLIC_KEY = "DApmUG7-6FFH6OAFV";
const EMAILJS_SERVICE_ID = "service_zjk7rk9";
const EMAILJS_TEMPLATE_ID = "template_r32n9il";

/* Initialize EmailJS */
emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
});

/* =====================================
   QUESTIONS
===================================== */

const questions = [
    {
        question: "မမ မောင်မောင့်ကိုစိတ်မဆိုးနဲ့တော့နော် 🥺",
        positive: "မစိတ်ဆိုးတော့ဘူး 💕",
        negative: "စိတ်ဆိုးတယ် 😤",
        sticker: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnhzMGU1dXphYjI2NWE2OXQ3a3BmcThhcDRwcDJzOHQwdXBiZjRnOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/momVYAcL5lIdKBbyrl/giphy.gif"
    },
    {
        question: "မောင်မောင့်ကိုခွင့်လွှတ်ပေးမယ်မလား🥹",
        positive: "ခွင့်လွှတ်ပေးမယ် 💕",
        negative: "မခွင့်လွှတ်ဘူး 😤",
        sticker: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnhzMGU1dXphYjI2NWE2OXQ3a3BmcThhcDRwcDJzOHQwdXBiZjRnOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/A0Zt7yuDULiy4ofmVD/giphy.gif"
    },
    {
        question: "နောက်ခါမဖြစ်စေရဘူးလေ ယုံပေးနော်မမ 🥺",
        positive: "ယုံပေးမယ် 💕",
        negative: "မယုံဘူး 😤",
        sticker: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnhzMGU1dXphYjI2NWE2OXQ3a3BmcThhcDRwcDJzOHQwdXBiZjRnOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/93mS3A87wfmOySC29W/giphy.gif"
    },
    {
        question: "မောင့်ကိုအာဘွားပေး🥹",
        positive: "အာဘွားပါရှင့် 💋",
        negative: "ပေးစရာလား 😤",
        sticker: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnhzMGU1dXphYjI2NWE2OXQ3a3BmcThhcDRwcDJzOHQwdXBiZjRnOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gSQp32H82WETR5EFO6/giphy.gif"
    },
    {
        question: "နောက်ဆုံးတစ်ခု... မောင့်ကိုပြန်ချစ်မလား 💕",
        positive: "အရမ်းချစ်တယ် 💕",
        negative: "မချစ်ဘူး 😤",
        sticker: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnhzMGU1dXphYjI2NWE2OXQ3a3BmcThhcDRwcDJzOHQwdXBiZjRnOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/vFKqnCdLPNOKc/giphy.gif"
    }
];

/* =====================================
   VARIABLES
===================================== */

let currentIndex = 0;
let answers = [];
let negativeMoveCount = 0;

/* =====================================
   ELEMENTS
===================================== */

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const finalScreen = document.getElementById("finalScreen");

const startBtn = document.getElementById("startBtn");
const positiveBtn = document.getElementById("positiveBtn");
const negativeBtn = document.getElementById("negativeBtn");

const questionText = document.getElementById("questionText");
const stickerImage = document.getElementById("stickerImage");
const currentQuestion = document.getElementById("currentQuestion");
const progressFill = document.getElementById("progressFill");

const restartBtn = document.getElementById("restartBtn");
const emailStatus = document.getElementById("emailStatus");

/* =====================================
   START
===================================== */

startBtn.addEventListener("click", function () {
    currentIndex = 0;
    answers = [];
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    loadQuestion();
    createHearts();
});

/* Restart Button logic */
if (restartBtn) {
    restartBtn.addEventListener("click", function () {
        finalScreen.classList.remove("active");
        startScreen.classList.add("active");
    });
}

/* =====================================
   LOAD QUESTION
===================================== */

function loadQuestion() {
    const q = questions[currentIndex];
    questionText.textContent = q.question;
    positiveBtn.textContent = q.positive;
    negativeBtn.textContent = q.negative;
    stickerImage.src = q.sticker;
    currentQuestion.textContent = currentIndex + 1;

    const progress = ((currentIndex + 1) / questions.length) * 100;
    progressFill.style.width = progress + "%";

    resetNegativeButton();
}

/* =====================================
   POSITIVE ANSWER
===================================== */

positiveBtn.addEventListener("click", function () {
    const q = questions[currentIndex];
    answers.push({
        question: q.question,
        answer: q.positive
    });

    currentIndex++;

    if (currentIndex >= questions.length) {
        showFinal();
    } else {
        loadQuestion();
    }
});

/* =====================================
   NEGATIVE BUTTON
===================================== */

negativeBtn.addEventListener("click", function (event) {
    event.preventDefault();
    moveNegativeButton();
});

negativeBtn.addEventListener(
    "touchstart",
    function (event) {
        event.preventDefault();
        moveNegativeButton();
    },
    { passive: false }
);

/* =====================================
   SCALE NEGATIVE & POSITIVE BUTTONS
===================================== */

function moveNegativeButton() {
    negativeMoveCount++;

    // Yes ခလုတ် အရမ်းကြီးပြီး ဘောင်မထွက်အောင် ညှိထားပါသည်
    const yesScale = Math.min(1.7, 1 + (negativeMoveCount * 0.12)); 
    const noScale = Math.max(0.2, 1 - (negativeMoveCount * 0.08)); 

    positiveBtn.style.transform = `scale(${yesScale})`;
    negativeBtn.style.transform = `scale(${noScale})`;

    /* စာသား ပြောင်းပေးရန် */
    if (negativeMoveCount === 3) {
        negativeBtn.textContent = "မရဘူးနော်";
    } else if (negativeMoveCount === 6) {
        negativeBtn.textContent = "ဘာလို့နှိပ်တာလဲ";
    } else if (negativeMoveCount >= 9) {
        negativeBtn.textContent = "Yes ကိုပဲနှိပ်ပါ 🥺";
    }
}

/* =====================================
   RESET NEGATIVE BUTTON
===================================== */

function resetNegativeButton() {
    negativeMoveCount = 0;
    negativeBtn.textContent = questions[currentIndex].negative;

    positiveBtn.style.transform = "scale(1)";
    negativeBtn.style.transform = "scale(1)";
}

/* =====================================
   SHOW FINAL SCREEN
===================================== */

function showFinal() {
    quizScreen.classList.remove("active");
    finalScreen.classList.add("active");
    sendAnswersByEmail();
}

/* =====================================
   SEND EMAIL
===================================== */

function sendAnswersByEmail() {
    emailStatus.textContent = "Sending your answers...";

    let answerText = "";
    answers.forEach(function (item, index) {
        answerText += `Question ${index + 1}: ${item.question}\n`;
        answerText += `Answer: ${item.answer}\n\n`;
    });

    const templateParams = {
        answers: answerText,
        total_questions: questions.length,
        message: "Someone just completed your Love Quiz! ❤️"
    };

    emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
    )
    .then(function () {
        emailStatus.textContent = "Your answers have been sent! ❤️";
    })
    .catch(function (error) {
        console.error("EmailJS Error:", error);
        emailStatus.textContent = "Your answers are saved ❤️";
    });
}

/* =====================================
   FLOATING HEARTS
===================================== */

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    const hearts = ["❤️", "💕", "💗", "💖", "💘"];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.querySelector(".background-hearts").appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 10000);
}

function createHearts() {
    setInterval(createHeart, 700);
}