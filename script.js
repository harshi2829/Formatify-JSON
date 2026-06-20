/**
 * script.js — JSON Formatter & Validator
 *
 * Responsibilities:
 *  - Validate raw JSON from the input textarea
 *  - Format (pretty-print) valid JSON with 2-space indent
 *  - Minify (compact) valid JSON
 *  - Copy the output textarea content to the clipboard
 *  - Show clear success / error feedback to the user
 *
 * No third-party libraries are used — plain ES6+ JavaScript only.
 */

'use strict';

/* ============================================================
   1. DOM REFERENCES
   Gathered once at startup and reused throughout the module.
   ============================================================ */

/** @type {HTMLTextAreaElement} */
const jsonInput = document.getElementById('json-input');

/** @type {HTMLTextAreaElement} */
const jsonOutput = document.getElementById('json-output');

/** @type {HTMLElement} */
const statusBar = document.getElementById('status-bar');

/** @type {HTMLElement} */
const errorBox = document.getElementById('error-box');

/** @type {HTMLElement} */
const copyToast = document.getElementById('copy-toast');

/** @type {HTMLButtonElement} */
const btnValidate = document.getElementById('btn-validate');

/** @type {HTMLButtonElement} */
const btnFormat = document.getElementById('btn-format');

/** @type {HTMLButtonElement} */
const btnMinify = document.getElementById('btn-minify');

/** @type {HTMLButtonElement} */
const btnCopy = document.getElementById('btn-copy');

/** @type {HTMLButtonElement} */
const btnClearInput = document.getElementById('btn-clear-input');


/* ============================================================
   2. STATE
   A tiny flag so Format / Minify know the input is already
   confirmed valid, avoiding a redundant re-parse on simple
   repeated operations.
   ============================================================ */

/** True when the current input has passed JSON.parse without error. */
let isInputValid = false;


/* ============================================================
   3. UTILITY FUNCTIONS
   ============================================================ */

/**
 * Reads and trims the raw text from the input textarea.
 * @returns {string} Trimmed input string.
 */
function getRawInput() {
  return jsonInput.value.trim();
}

/**
 * Writes text into the output textarea.
 * @param {string} text - Content to display.
 */
function setOutput(text) {
  jsonOutput.value = text;
}

/**
 * Clears both the status bar and the error box,
 * resetting them to their default hidden state.
 */
function clearFeedback() {
  statusBar.textContent = '';
  statusBar.className = 'status-bar';       // remove .valid / .invalid classes

  errorBox.textContent = '';
  errorBox.classList.remove('visible');     // collapses the error box via CSS
}

/**
 * Displays a "Valid JSON ✅" status message.
 */
function showValidStatus() {
  clearFeedback();
  statusBar.textContent = 'Valid JSON ✅';
  statusBar.classList.add('valid');
}

/**
 * Displays an "Invalid JSON ❌" status and shows the exact
 * SyntaxError message returned by JSON.parse.
 *
 * @param {SyntaxError} error - The error thrown by JSON.parse.
 */
function showInvalidStatus(error) {
  clearFeedback();

  statusBar.textContent = 'Invalid JSON ❌';
  statusBar.classList.add('invalid');

  // Show the full, unmodified error message so the user gets actionable info
  errorBox.textContent = error.message;
  errorBox.classList.add('visible');
}

/**
 * Attempts to parse a JSON string.
 * Returns an object describing whether parsing succeeded.
 *
 * @param {string} raw - The raw JSON string to parse.
 * @returns {{ ok: boolean, value: any, error: SyntaxError|null }}
 */
function tryParseJSON(raw) {
  try {
    const value = JSON.parse(raw);
    return { ok: true, value, error: null };
  } catch (error) {
    return { ok: false, value: null, error };
  }
}

/**
 * Shows the copy-success toast for 2 seconds, then fades it out.
 */
function showCopyToast() {
  copyToast.classList.add('visible');
  setTimeout(() => {
    copyToast.classList.remove('visible');
  }, 2000);
}


/* ============================================================
   4. CORE ACTIONS
   Each action maps directly to one button in the UI.
   ============================================================ */

/**
 * ACTION: Validate
 * Reads the input, attempts to parse, and updates the status bar.
 * Sets the module-level `isInputValid` flag accordingly.
 */
function handleValidate() {
  const raw = getRawInput();

  // Guard: empty input
  if (!raw) {
    clearFeedback();
    statusBar.textContent = 'Please paste some JSON to validate.';
    statusBar.className = 'status-bar';
    isInputValid = false;
    return;
  }

  const result = tryParseJSON(raw);

  if (result.ok) {
    showValidStatus();
    isInputValid = true;
  } else {
    showInvalidStatus(result.error);
    isInputValid = false;
    setOutput('');  // clear stale output if any
  }
}

/**
 * ACTION: Format
 * Pretty-prints the JSON using 2-space indentation.
 * Re-validates the input first if the valid-flag is not set.
 */
function handleFormat() {
  const raw = getRawInput();

  if (!raw) {
    statusBar.textContent = 'Input is empty — nothing to format.';
    return;
  }

  const result = tryParseJSON(raw);

  if (!result.ok) {
    // Show the error so the user understands why formatting failed
    showInvalidStatus(result.error);
    isInputValid = false;
    return;
  }

  // JSON.stringify with null replacer and 2-space indent = pretty-print
  const formattedJSON = JSON.stringify(result.value, null, 2);
  setOutput(formattedJSON);
  showValidStatus();
  isInputValid = true;
}

/**
 * ACTION: Minify
 * Compacts the JSON — removes all unnecessary whitespace.
 * Re-validates the input first if the valid-flag is not set.
 */
function handleMinify() {
  const raw = getRawInput();

  if (!raw) {
    statusBar.textContent = 'Input is empty — nothing to minify.';
    return;
  }

  const result = tryParseJSON(raw);

  if (!result.ok) {
    showInvalidStatus(result.error);
    isInputValid = false;
    return;
  }

  // JSON.stringify with no indent argument = compact / minified
  const minifiedJSON = JSON.stringify(result.value);
  setOutput(minifiedJSON);
  showValidStatus();
  isInputValid = true;
}

/**
 * ACTION: Copy Output
 * Copies the current content of the output textarea to the clipboard.
 * Uses the modern Clipboard API with a graceful fallback for older browsers.
 */
async function handleCopy() {
  const outputText = jsonOutput.value;

  if (!outputText) {
    // Nothing to copy — give a gentle nudge
    copyToast.textContent = '⚠️ Output is empty.';
    showCopyToast();
    // Reset toast message after it disappears
    setTimeout(() => { copyToast.textContent = '✅ Copied to clipboard!'; }, 2200);
    return;
  }

  try {
    // Modern Clipboard API (requires HTTPS or localhost)
    await navigator.clipboard.writeText(outputText);
    showCopyToast();
  } catch (_err) {
    // Fallback: select the textarea text and use execCommand
    jsonOutput.select();
    const success = document.execCommand('copy');
    if (success) {
      showCopyToast();
    } else {
      copyToast.textContent = '❌ Copy failed. Please copy manually.';
      showCopyToast();
      setTimeout(() => { copyToast.textContent = '✅ Copied to clipboard!'; }, 2200);
    }
  }
}

/**
 * ACTION: Clear Input
 * Resets the input textarea and all feedback elements.
 */
function handleClearInput() {
  jsonInput.value = '';
  setOutput('');
  clearFeedback();
  isInputValid = false;
  jsonInput.focus();
}


/* ============================================================
   5. EVENT LISTENERS
   Wired here to keep the action functions free of DOM coupling.
   ============================================================ */

btnValidate.addEventListener('click', handleValidate);
btnFormat.addEventListener('click', handleFormat);
btnMinify.addEventListener('click', handleMinify);
btnCopy.addEventListener('click', handleCopy);
btnClearInput.addEventListener('click', handleClearInput);

/**
 * Real-time feedback: if the user starts editing after an invalid
 * parse, clear the stale error so it doesn't mislead them.
 */
jsonInput.addEventListener('input', () => {
  if (!isInputValid) {
    clearFeedback();
  }
  // Reset the valid flag so the next Format/Minify click re-validates
  isInputValid = false;
});

/**
 * Keyboard shortcut: Ctrl+Enter (or Cmd+Enter on Mac) → Format
 * Makes power-user workflows faster without cluttering the UI.
 */
jsonInput.addEventListener('keydown', (event) => {
  const isMac = navigator.platform.toUpperCase().includes('MAC');
  const modifier = isMac ? event.metaKey : event.ctrlKey;

  if (modifier && event.key === 'Enter') {
    event.preventDefault();
    handleFormat();
  }
});
