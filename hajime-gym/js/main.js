// ==========================================================
// はじめジム LP - main.js
// ==========================================================

// ---------- 予約フォームの入力チェック ----------
// ※ポートフォリオ用なので送信はせず、完了メッセージだけ表示します。
//   実案件では Formspree / Googleフォーム / サーバー側のプログラムなどに送信します。
const form = document.getElementById('reserve-form');
const doneMessage = document.getElementById('form-done');

const rules = {
  name: (v) => (v.trim() ? '' : 'お名前を入力してください'),
  email: (v) => {
    if (!v.trim()) return 'メールアドレスを入力してください';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'メールアドレスの形式が正しくありません';
  },
  tel: (v) => {
    if (!v.trim()) return '電話番号を入力してください';
    return /^[0-9０-９\-－]{10,13}$/.test(v.trim()) ? '' : '電話番号は数字とハイフンで入力してください';
  },
};

function validateField(name) {
  const input = form.elements[name];
  const message = rules[name](input.value);
  const errorEl = document.getElementById(`${name}-error`);
  errorEl.textContent = message;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (message) input.setAttribute('aria-describedby', errorEl.id);
  return !message;
}

// 入力欄から離れたときにチェック
Object.keys(rules).forEach((name) => {
  form.elements[name].addEventListener('blur', () => validateField(name));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const results = Object.keys(rules).map(validateField);
  if (results.every(Boolean)) {
    doneMessage.hidden = false;
    form.querySelectorAll('input, button').forEach((el) => (el.disabled = true));
  } else {
    // 最初のエラー項目にカーソルを移動
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
  }
});

// ---------- スマホ用の固定ボタン ----------
// ファーストビューを過ぎたら表示し、予約フォームが見えている間は隠す
const stickyCta = document.getElementById('sticky-cta');
const hero = document.querySelector('.hero');
const reserve = document.getElementById('reserve');
let heroVisible = true;
let reserveVisible = false;

const update = () => stickyCta.classList.toggle('is-visible', !heroVisible && !reserveVisible);

new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; update(); }).observe(hero);
new IntersectionObserver(([entry]) => { reserveVisible = entry.isIntersecting; update(); }).observe(reserve);
