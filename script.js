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