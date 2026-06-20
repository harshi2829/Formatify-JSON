# JSON Formatter & Validator

A clean, lightweight JSON Formatter and Validator built with **plain HTML, CSS, and JavaScript** — no frameworks, no bundlers, no external libraries. Drop it anywhere and it works.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Validate** | Instantly checks whether your JSON is syntactically correct |
| **Exact error messages** | Shows the raw `SyntaxError` from `JSON.parse` — no vague "invalid JSON" messages |
| **Format** | Pretty-prints JSON with 2-space indentation for readability |
| **Minify** | Removes all whitespace for compact, production-ready JSON |
| **Copy output** | Copies the output to your clipboard with a visual confirmation toast |
| **Clear input** | One-click reset of both panels |
| **Keyboard shortcut** | `Ctrl+Enter` (or `Cmd+Enter` on Mac) triggers Format instantly |
| **Responsive layout** | Side-by-side panels on desktop, stacked on mobile |
| **Zero dependencies** | No npm, no CDN, no frameworks — 100% vanilla |

---

## 📁 File Structure

```
json-formatter/
├── index.html   ← Page structure & semantic markup
├── style.css    ← All styles (dark theme, layout, components)
├── script.js    ← All logic (validate, format, minify, copy)
└── README.md    ← This file
```

Each file has a single, clear responsibility:

- **`index.html`** — defines the layout with semantic HTML5 elements. No inline styles or scripts.
- **`style.css`** — all visual design using CSS custom properties (design tokens) for easy theming.
- **`script.js`** — all DOM interaction and JSON logic. Functions are small, named, and documented with JSDoc.

---

## 🚀 How to Run Locally

No build step needed. Just open the file in your browser:

### Option A — Double-click
Double-click `index.html`. It opens directly in your default browser.

### Option B — VS Code Live Server
1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension.
2. Right-click `index.html` → **Open with Live Server**.

### Option C — Python (any machine with Python installed)
```bash
# Python 3
python -m http.server 8080

# Then open:
# http://localhost:8080
```

### Option D — Node.js `serve`
```bash
npx serve .
```

> **Note:** The Clipboard API (`navigator.clipboard`) requires either **HTTPS** or **localhost**. The app includes a `document.execCommand('copy')` fallback for plain `file://` contexts.

---

## ☁️ How to Deploy on Vercel

Vercel serves static files with zero configuration — this project is a perfect fit.

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit — JSON Formatter & Validator"
git remote add origin https://github.com/<your-username>/json-formatter.git
git push -u origin main
```

### Step 2 — Import to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in.
2. Click **Add New → Project**.
3. Select your GitHub repository.
4. Vercel auto-detects a static site — **no framework preset needed**.
5. Click **Deploy**.

Your app will be live at `https://json-formatter-<hash>.vercel.app` in under 30 seconds.

### Step 3 — Custom Domain (Optional)
In your Vercel project dashboard → **Settings → Domains** → add your own domain.

---

## 🧠 How It Works (Interview-Ready Summary)

1. The user pastes JSON into the **input textarea**.
2. Clicking **Validate** calls `JSON.parse()`. If it throws a `SyntaxError`, the exact error `.message` is shown in red. If it succeeds, a green "Valid JSON ✅" message appears.
3. **Format** calls `JSON.stringify(parsed, null, 2)` — the third argument (`2`) sets 2-space indentation.
4. **Minify** calls `JSON.stringify(parsed)` — omitting the indent argument produces compact JSON.
5. **Copy** uses the modern `navigator.clipboard.writeText()` API, with a `document.execCommand('copy')` fallback for unsupported environments.
6. All feedback is surfaced in dedicated `aria-live` regions so screen readers announce changes automatically.

---

## 👩‍💻 Developer

**Harshini V**  
📧 [harshiniharshi2829@gmail.com](mailto:harshiniharshi2829@gmail.com)

---

*Built for [Digital Heroes](https://digitalheroesco.com)*
