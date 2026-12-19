# Resume Maker

A resume builder made with HTML, CSS and JavaScript.

**Live demo:** `https://404rush.github.io/sse-web-dev-task/`

## Features

- Form for personal details, education, skills, projects and experience
- Add and remove many entries
- Live preview that changes while you type
- Two templates: Modern and Classic
- Accent colour and font choice
- Download as A4 PDF with print CSS
- Data is saved in LocalStorage
- Works on phone and desktop

## How to view

Open the live demo link. Or download the files and open `index.html` in a browser.

To save a PDF, click **Download PDF**. In the print window, choose **Save as PDF**. Turn off **Headers and footers**.

## How it is made

| File | Use |
| --- | --- |
| `index.html` | Page and form |
| `style.css` | Layout (Flexbox and Grid), templates, print rules |
| `script.js` | Live preview, add and remove cards, LocalStorage |

- JavaScript reads the form each time the user types. Then it builds the preview with the DOM.
- The data is saved as JSON in LocalStorage.
- `@media print` hides the form. Only the resume prints.

Based on The Odin Project [Foundations course](https://www.theodinproject.com/paths/foundations/courses/foundations/).
