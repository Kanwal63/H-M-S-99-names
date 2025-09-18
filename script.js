// حضرت محمد ﷺ کے اسماء مبارکہ
const prophetNames = [
  "احمد ﷺ","محمّد ﷺ","محمود ﷺ","قاسم ﷺ","عابد ﷺ","شاکر ﷺ","فاتح ﷺ","داعی ﷺ","منذر ﷺ","بشیر ﷺ","شهيد ﷺ","مشهود ﷺ",
  "شفيع ﷺ","ماحي ﷺ","نذير ﷺ","شاھد ﷺ","ھاد ﷺ","مھدي ﷺ","مراح ﷺ","مرجع ﷺ","فتّان ﷺ","ابو القاسم ﷺ","ابو الطاھر ﷺ","ھاشمي ﷺ",
  "ابي ﷺ","بكّاي ﷺ","داعي ﷺ","بشير ﷺ","عزيز ﷺ","رسول ﷺ","مكرّم ﷺ","مدّثر ﷺ","طه ﷺ","حامد ﷺ","محمّد ﷺ","مصطفى ﷺ",
  "ھاشم ﷺ","عبد الله ﷺ","يونس ﷺ","طه ﷺ","بدر ﷺ","مدين ﷺ","امين ﷺ","مكين ﷺ","صدّيق ﷺ","مھدي ﷺ","نور ﷺ","طبيب ﷺ",
  "صفيّ ﷺ","منتجب ﷺ","شاھد ﷺ","نور ﷺ","عبد الله ﷺ","احمد ﷺ","مجتبي ﷺ","تقي ﷺ","كامل ﷺ","صادق ﷺ","فتحي ﷺ","مصري ﷺ",
  "ابو بكر ﷺ","حافظ ﷺ","كامل ﷺ","صادق ﷺ","عبد الله ﷺ","كليم الله ﷺ","حبيب الله ﷺ","نجّي الله ﷺ","شفيع الله ﷺ","رسول الله ﷺ",
  "مصطفى الرحمة ﷺ","مقصود ﷺ","شاکور ﷺ","مجيد ﷺ","حبيب ﷺ","خاتم الانبيا ﷺ","مرسل ﷺ","قدوة ﷺ","امين ﷺ","مامون ﷺ","منصور ﷺ","مكين ﷺ",
  "مجيد ﷺ","بشير ﷺ","کريم ﷺ","حاکم ﷺ","حافظ الرسل ﷺ","سيد ﷺ","متذکر ﷺ","ذاکر ﷺ","فاخر ﷺ","طاهر ﷺ","خير ﷺ","ازر ﷺ",
  "رسول الرحمة ﷺ","مطاع ﷺ","بدر التم ﷺ","منير ﷺ","سراج ﷺ","منذر ﷺ","مبشر ﷺ","بشير ﷺ","مکرم ﷺ","مجيد ﷺ","مدعو ﷺ","خليل ﷺ",
  "قرين ﷺ","طاهر ﷺ","صادق ﷺ","جواد ﷺ","رسول الله صلّی الله عليه وسلم ﷺ","شاھد ﷺ","عادل ﷺ","رسول الله صلّی الله عليه وسلم ﷺ"
];

let targetWord = "";
const wordsContainer = document.getElementById("words-container");
const targetBox = document.getElementById("target-word");
const resultBox = document.getElementById("result");
const nextBtn = document.getElementById("next-btn");
const playAudioBtn = document.getElementById("play-audio");

// 🔊 آواز
function speakName(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "ar-SA"; 
  window.speechSynthesis.speak(msg);
}

// نیا سوال
function loadNewWord() {
  resultBox.textContent = "";
  wordsContainer.innerHTML = "";

  // اوپر والا لفظ
  targetWord = prophetNames[Math.floor(Math.random() * prophetNames.length)];
  targetBox.textContent = targetWord;

  // 4 آپشن
  let options = [targetWord];
  while (options.length < 4) {
    let randomName = prophetNames[Math.floor(Math.random() * prophetNames.length)];
    if (!options.includes(randomName)) {
      options.push(randomName);
    }
  }

  options.sort(() => Math.random() - 0.5);

  options.forEach(word => {
    const btn = document.createElement("button");
    btn.classList.add("word-btn");
    btn.textContent = word;
    btn.addEventListener("click", () => checkAnswer(word));
    wordsContainer.appendChild(btn);
  });

  // رنگ بدلنا
  const colors = ["#222", "#004d40", "#3e2723", "#1a237e", "#311b92"];
  document.querySelector(".target-box").style.background =
    colors[Math.floor(Math.random() * colors.length)];
}

// جواب چیک کریں
function checkAnswer(selected) {
  if (selected === targetWord) {
    resultBox.textContent = "✅ درست جواب!";
    resultBox.style.color = "lightgreen";
  } else {
    resultBox.textContent = "❌ غلط، دوبارہ کوشش کریں۔";
    resultBox.style.color = "red";
  }
}

// آواز بٹن
playAudioBtn.addEventListener("click", () => {
  speakName(targetWord);
});

// اگلا سوال
nextBtn.addEventListener("click", loadNewWord);

// Start
loadNewWord();
