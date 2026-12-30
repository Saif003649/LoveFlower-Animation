import { COLOR_PRESETS, CONFIG, makeSessionPayload, readSessionPayload, SESSION_KEY } from "./config.js";

const form = document.getElementById("love-form");
const messageInput = document.getElementById("love-message");
const formError = document.getElementById("form-error");

function setError(input, errorElement, message) {
  input.setCustomValidity(message);
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function clearFieldError(input, errorElement) {
  setError(input, errorElement, "");
}

function restoreSessionValues() {
  const saved = readSessionPayload();
  if (!saved) return;
  form.elements.yourName.value = saved.yourName;
  form.elements.recipientName.value = saved.recipientName;
  messageInput.value = saved.message || CONFIG.message;
  const radio = form.querySelector(`input[name="colorPreset"][value="${saved.colorPreset}"]`);
  if (radio) radio.checked = true;
  updateSelectedPalette();
}

function updateSelectedPalette() {
  form.querySelectorAll(".palette-option").forEach(option => {
    const radio = option.querySelector("input[type=radio]");
    option.classList.toggle("selected", Boolean(radio?.checked));
  });
}

restoreSessionValues();

for (const [inputId, errorId] of [
  ["your-name", "your-name-error"],
  ["recipient-name", "recipient-name-error"],
  ["love-message", "message-error"]
]) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.addEventListener("input", () => clearFieldError(input, error));
  input.addEventListener("blur", () => {
    if (inputId === "love-message" && !input.value.trim()) {
      setError(input, error, "Please enter a love message.");
    } else {
      clearFieldError(input, error);
    }
  });
}

form.querySelectorAll('input[name="colorPreset"]').forEach(radio => {
  radio.addEventListener("change", updateSelectedPalette);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  formError.textContent = "";

  const yourName = form.elements.yourName;
  const recipientName = form.elements.recipientName;
  const checks = [
    [messageInput, document.getElementById("message-error"), "Please enter a love message."]
  ];
  let firstInvalid = null;
  for (const [input, error, message] of checks) {
    if (!input.value.trim()) {
      setError(input, error, message);
      firstInvalid ??= input;
    } else {
      clearFieldError(input, error);
    }
  }
  if (firstInvalid) {
    firstInvalid.focus();
    formError.textContent = "Please fill in the highlighted fields to continue.";
    return;
  }

  const selected = form.querySelector('input[name="colorPreset"]:checked')?.value || "rose";
  const payload = makeSessionPayload({
    yourName: yourName.value,
    recipientName: recipientName.value,
    message: messageInput.value,
    colorPreset: Object.hasOwn(COLOR_PRESETS, selected) ? selected : "rose"
  });

  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  } catch {
    formError.textContent = "This browser tab cannot save session data. Allow site storage, then try again.";
    return;
  }
  window.location.assign(new URL("./flower.html", window.location.href));
});
