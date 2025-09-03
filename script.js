
let fontSize = 16;

function toggleContrast() {
  document.body.classList.toggle('high-contrast');
}

function changeFontSize(change) {
  fontSize += change;
  document.body.style.fontSize = fontSize + 'px';
}

function setLanguage(lang) {
  document.querySelectorAll('[data-en]').forEach(el => {
    el.innerText = el.getAttribute(`data-${lang}`);
  });
}
