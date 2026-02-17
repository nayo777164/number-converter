// script.js

// Universal conversion function
function convert(value, fromBase, toBase) {
  const trimmed = value.trim();

  if (trimmed === "") {
    return { result: "", error: "" };
  }

  // Negative numbers not supported
  if (trimmed.includes("-")) {
    return { result: "", error: "Negative numbers are not supported" };
  }

  // Define valid digits for the selected base
  const digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const validDigits = digits.slice(0, fromBase).split("");

  // Check every character is valid for the fromBase
  for (let char of trimmed.toUpperCase()) {
    if (!validDigits.includes(char)) {
      return {
        result: "",
        error: `Invalid character "${char}" for base ${fromBase}`,
      };
    }
  }

  // Convert to decimal using built-in parseInt
  const decimalValue = parseInt(trimmed, fromBase);

  // Safety check (should rarely trigger)
  if (isNaN(decimalValue)) {
    return { result: "", error: "Invalid number for selected base" };
  }

  // If target is decimal
  if (toBase === 10) {
    return { result: decimalValue.toString(), error: null };
  }

  // Convert decimal → target base
  let result = decimalValue.toString(toBase);

  // Show hexadecimal in uppercase (common convention)
  if (toBase === 16) {
    result = result.toUpperCase();
  }

  return { result, error: null };
}

// DOM elements
const inputEl = document.getElementById("input");
const fromBaseEl = document.getElementById("from-base");
const toBaseEl = document.getElementById("to-base");
const convertBtn = document.getElementById("convert-btn");
const outputEl = document.getElementById("output");
const toggleModeBtn = document.getElementById("toggle-mode");

// Variables for state
let isDark = false;

// Function to handle conversion and update UI
function handleConvert() {
  const value = inputEl.value;
  const fromBase = parseInt(fromBaseEl.value);
  const toBase = parseInt(toBaseEl.value);

  const { result, error } = convert(value, fromBase, toBase);

  outputEl.innerHTML = ""; // Clear previous output

  if (error) {
    const errorP = document.createElement("p");
    errorP.className = "error";
    errorP.textContent = error;
    outputEl.appendChild(errorP);
  } else if (result) {
    const labelP = document.createElement("p");
    labelP.className = "result-label";
    labelP.textContent = "Result:";

    const resultP = document.createElement("p");
    resultP.className = "result";
    resultP.textContent = result;

    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.textContent = "📋 Copy";
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(result)
        .then(() => alert("Copied to clipboard!"))
        .catch(() => alert("Failed to copy"));
    });

    outputEl.appendChild(labelP);
    outputEl.appendChild(resultP);
    outputEl.appendChild(copyBtn);
  } else {
    const placeholderP = document.createElement("p");
    placeholderP.className = "placeholder";
    placeholderP.textContent = "—";
    outputEl.appendChild(placeholderP);
  }
}

// Event listeners for auto-convert
inputEl.addEventListener("input", handleConvert);
fromBaseEl.addEventListener("change", handleConvert);
toBaseEl.addEventListener("change", handleConvert);
convertBtn.addEventListener("click", handleConvert);

// Dark/Light mode toggle
toggleModeBtn.addEventListener("click", () => {
  isDark = !isDark;
  document.body.classList.toggle("dark-mode", isDark);
  toggleModeBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Initial convert on load
handleConvert();