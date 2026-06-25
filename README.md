# Veduma Assistant

A responsive React + Vite AI workspace powered by the Gemini API.

## Setup

1. Copy `.env.example` to `.env`.
2. Add your Gemini API key as `VITE_GEMINI_API_KEY`.
3. Run `npm run dev`.

The default model is `gemini-2.5-flash`. Override it with
`VITE_GEMINI_MODEL` if needed. Temporary overloads are retried automatically,
then routed to `gemini-2.5-flash-lite` as a fallback.

Because Vite exposes `VITE_*` variables to the browser, use a restricted key
for local demos. In production, proxy Gemini through a server-side API.

## Features

- Four task-specific AI modes
- Responsive sidebar and mobile navigation
- Dark mode saved in localStorage
- Loading, error, copy, and feedback states
- Feedback history saved in localStorage
- Reusable functional React components
