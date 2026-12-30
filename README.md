# WoodMart

WoodMart is a mobile-first B2B wood and timber marketplace demo built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (typically `http://localhost:5173`).

## Demo flows

- OTP: use mobile number `9876543210` and OTP `123456`.
- Use the role selection to enter as Buyer or Seller.
- Browse, save, search, calculate wood volume, send enquiries and chat as a guest or buyer.
- Send a quotation from the Seller enquiry screen.
- Compare, revise, accept or download a quotation as a buyer.
- The role switcher on the auth screen can return to either role.
- Demo seller approval completes automatically.

## Tech stack

React, Vite, Tailwind CSS, GSAP, React Router, Zustand with persistence, React Hook Form, Lucide React and jsPDF.

All data and actions are local demo data. Replace `src/services/mockApi.js` with real API calls when a backend is available.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm test` - run Vitest
- `npm run preview` - preview the production build
