<<<<<<< HEAD
const passwordInput = document.getElementById('password');
const generateBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copy');
const lengthInput = document.getElementById('length');
const lengthValue = document.getElementById('length-value');

const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');

const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';

// Update slider value display
lengthInput.addEventListener('input', () => {
  lengthValue.textContent = lengthInput.value;
});

function generatePassword() {
  const length = Number(lengthInput.value);

  let charSet = '';
  if (uppercaseCheckbox.checked) charSet += upperChars;
  if (lowercaseCheckbox.checked) charSet += lowerChars;
  if (numbersCheckbox.checked) charSet += numberChars;
  if (symbolsCheckbox.checked) charSet += symbolChars;

  if (!charSet) {
    alert('Please select at least one character type!');
    return;
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    password += charSet[Math.floor(Math.random() * charSet.length)];
  }

  passwordInput.value = password;
}

// Copy password to clipboard
copyBtn.addEventListener('click', () => {
  passwordInput.select();
  passwordInput.setSelectionRange(0, 99999); // for mobile
  document.execCommand('copy');
  alert('Password copied to clipboard!');
});

generateBtn.addEventListener('click', generatePassword);
=======
// Paragraphs with more words
const sentences15 = [
  "Typing is really fun and helps you practice every single day to improve your speed and accuracy.",
  "Quick brown fox jumps over the lazy dog very swiftly while learning to type quickly and accurately.",
  "Code every day and try to learn new programming techniques to improve logic and typing skill."
];

const sentences30 = [
  "The quick brown fox jumps over the lazy dog many times, which is a fun way to practice typing speed and improve overall keyboard skills.",
  "Learning to type accurately is very important for both beginners and advanced users, because consistent practice helps you improve typing efficiency and reduce errors.",
  "JavaScript makes web pages interactive and dynamic, allowing programmers to create engaging content while typing code improves logic, reasoning, and keyboard speed significantly."
];

const sentences60 = [
  "Consistency and daily practice will greatly improve your typing speed and accuracy. Focus on typing every word correctly before trying to increase speed. Remember to take small breaks to stay relaxed and avoid mistakes, which helps you type longer without fatigue. Typing regularly strengthens your muscle memory and builds confidence over time.",
  "Typing tests are very useful to strengthen your keyboard skills and overall efficiency. With regular effort, you can gradually type faster while maintaining accuracy. Accuracy is more important than speed in the beginning, and daily practice ensures steady improvement in performance. Keep challenging yourself with new paragraphs to develop endurance and confidence.",
  "Web development and programming require efficient typing. Writing clean code quickly is essential for productivity. Practicing daily helps build confidence and speed. Maintaining focus reduces errors and allows you to type longer paragraphs without fatigue. Challenge yourself with diverse and longer texts to become a professional typist."
];

let timerInterval = null;
let isTyping = false;
let timeLeft = 30;
let selectedTime = 30;
const input = document.getElementById("input");
let currentSentences = [];
let sentenceIndex = 0;

// Select paragraphs based on timer
function selectSentences() {
  const selected = parseInt(document.getElementById("timeOption").value);
  if (selected === 15) return [...sentences15];
  else if (selected === 30) return [...sentences30];
  else return [...sentences60];
}

// Start test
function startTest() {
  clearInterval(timerInterval);

  selectedTime = parseInt(document.getElementById("timeOption").value);
  timeLeft = selectedTime;
  document.getElementById("time").innerText = timeLeft;

  input.value = "";
  input.disabled = false;
  input.focus();

  document.getElementById("wpm").innerText = 0;
  document.getElementById("accuracy").innerText = 0;

  currentSentences = selectSentences();
  sentenceIndex = 0;

  showSentence(currentSentences[sentenceIndex]);

  isTyping = false;
}

// Reset test
function resetTest() {
  clearInterval(timerInterval);
  input.value = "";
  input.disabled = true;

  document.getElementById("sentenceContainer").innerText = "Click Start to begin...";
  document.getElementById("time").innerText = 0;
  document.getElementById("wpm").innerText = 0;
  document.getElementById("accuracy").innerText = 0;

  timeLeft = selectedTime;
  isTyping = false;
  currentSentences = [];
  sentenceIndex = 0;
}

// Show sentence with spans for coloring
function showSentence(text) {
  const container = document.getElementById("sentenceContainer");
  container.innerHTML = "";

  text.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    span.classList.add("sentence-char"); // default class
    container.appendChild(span);
  });
}

// Start timer on first input
input.addEventListener("input", () => {
  if (!isTyping) {
    startTimer();
    isTyping = true;
  }

  calculateResults();

  const typedText = input.value;
  const currentSentence = currentSentences[sentenceIndex];
  const spans = document.querySelectorAll("#sentenceContainer span");

  spans.forEach((span, index) => {
    span.classList.remove("correct", "incorrect");

    if (typedText[index] == null) {
      // untyped
    } else if (typedText[index] === span.innerText) {
      span.classList.add("correct");
    } else {
      span.classList.add("incorrect");
    }
  });

  // Auto next paragraph
  if (typedText === currentSentence) {
    sentenceIndex++;
    if (sentenceIndex < currentSentences.length) {
      input.value = "";
      showSentence(currentSentences[sentenceIndex]);
    } else {
      endTest();
    }
  }
});

// Timer function
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("time").innerText = timeLeft;

    calculateResults();

    if (timeLeft <= 0) endTest();
  }, 1000);
}

// End test
function endTest() {
  clearInterval(timerInterval);
  input.disabled = true;
  alert(`⏱ Time's up!\nWPM: ${document.getElementById("wpm").innerText}\nAccuracy: ${document.getElementById("accuracy").innerText}%`);
}

// Calculate WPM & accuracy
function calculateResults() {
  const typedText = input.value;
  const currentSentence = currentSentences[sentenceIndex] || "";
  if (typedText.length === 0) {
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = 0;
    return;
  }

  const typedWords = typedText.trim().split(/\s+/);
  const timeUsed = (selectedTime - timeLeft) / 60;
  const wpm = timeUsed > 0 ? Math.round(typedWords.length / timeUsed) : 0;

  let correctChars = 0;
  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === currentSentence[i]) correctChars++;
  }

  const accuracy = Math.round((correctChars / typedText.length) * 100);

  document.getElementById("wpm").innerText = wpm;
  document.getElementById("accuracy").innerText = accuracy;
}
>>>>>>> acf570b0096ddb4b76555b281090bbc96fa4a6b5
