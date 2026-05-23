# test-counter

A clean counter app with plus, minus, reset, and mobile-friendly layout — built as a static calculator tool.

## Features

- Basic arithmetic: addition, subtraction, multiplication, division
- Percentage key
- Backspace to delete last character
- Keyboard support: digits, operators, Enter (=), Escape (clear), Backspace
- Mobile-friendly responsive layout
- Error handling for invalid expressions and division by zero

## Usage

Open `index.html` directly in any modern browser — no server or build step required.

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0–9` | Digit input |
| `+ - * /` | Operators |
| `.` | Decimal point |
| `%` | Percent |
| `Enter` or `=` | Calculate |
| `Escape` | Clear |
| `Backspace` | Delete last character |

## Files

- `index.html` — markup and button grid
- `style.css` — dark theme, CSS grid layout, responsive breakpoints
- `app.js` — expression engine, keyboard listener, display logic