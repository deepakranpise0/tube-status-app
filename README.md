# London Tube Line Status SPA

LONDON Tube SPA

---

## Technologies Used

- React + TypeScript
- Vite (build tool)
- SCSS (styling)
- Jest + React Testing Library (unit/integration tests)
- TfL Unified API
- GitHub Copilot with Gemini 2.0 Flash support

---

## How to Build the Code

```bash
npm install
npm run build
```

---

## How to Run the Application

```bash
npm run dev
```

This will start the development server at `http://localhost:5173` (or your configured port).

---

## How to Run Tests

### Unit & Integration Tests

```bash
npm test
```

### Accessibility Tests

```bash
npm run test:a11y
```
---

## 🔐 API Configuration

Before running the app, create a `.env` file based on `.env.example`:

```env
VITE_TFL_APP_ID=your_app_id
VITE_TFL_API_KEY=your_api_key
```

These credentials are required to access the TfL API. **Do not commit your `.env` file.**

---

## 📱 Responsive Layout

- ✅ Mobile: 1 column
- ✅ Tablet/Laptop: 2 columns
- ✅ Auto-reflows using CSS Grid

---

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML and ARIA roles
- Keyboard navigation and screen reader support
- Automated checks via `jest-axe`

---

## 💡 Assumptions

- Each tube line returns one primary status via the TfL API.
- API credentials are managed via environment variables.
- The app is client-side only and does not persist data.

---

## 🧠 Author

Deepak Ranpise  
Full Stack Developer | Manchester, UK  
Specializing in scalable React architectures, validation frameworks, and secure integrations.

---
