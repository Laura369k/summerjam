# 🐾 PawPlan Premium

The **premium**, completely **ad-free** tier of the PawPlan pet-care app. It
expands the basic feeding calculator into full diet tracking, health insights,
and everyday care support for dogs and cats.

> ⚕️ **PawPlan offers general guidance and does not replace professional
> veterinary care.** For weight, medical, or special-diet decisions, always
> consult your veterinarian. This reminder is shown throughout the app.

## Features

1. **Diet tracking** — Log meals (offered vs. eaten) and weigh-ins, and see
   trends in charts across day, week, and month views.
2. **Overweight assessment** — Uses breed, age, weight, and height to classify
   underweight / healthy / overweight / obese, with the exact percent from
   ideal, a target weight, and a realistic timeline at a safe pace.
3. **Food recommendations** — Suggests foods matched to the pet's profile and
   weight goal, filters out anything containing recorded allergens, and sorts
   by affordability with per-day portion estimates.
4. **AI chat assistant** — Ask about diet, health, and care; answers are
   personalized to the active pet's profile. Runs locally by default; can be
   pointed at a live LLM endpoint (see below).
5. **Where to buy affordable food** — Price comparisons across stores, deal
   flags, cheapest-store highlighting, and money-saving tips.
6. **Nearby veterinary offices** — Sample directory plus live map search and
   directions using the browser's geolocation.
7. **Feeding reminders** — Customizable, repeatable reminders with browser
   notifications and next-fire scheduling.
8. **Pet-care guides** — Step-by-step grooming and hygiene instructions
   (fur brushing, teeth, nails, ears/eyes, bathing) tailored to the pet's
   coat type.
9. **More detail everywhere** — Fuller nutritional breakdowns, calorie targets,
   richer profiles, and deeper explanations than the free tier.

## Tech stack

- **React 18 + TypeScript** with **Vite**
- **React Router** for navigation
- **Recharts** for diet/weight trend charts
- **localStorage** persistence (no backend required — private and offline-first)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Optional: live AI assistant

The assistant answers locally out of the box. To use a live LLM instead, set a
global endpoint that accepts `{ system, messages }` and returns `{ text }`:

```js
window.__PAWPLAN_AI_ENDPOINT__ = 'https://your-backend.example/chat'
```

The app falls back to the local engine automatically if the endpoint is unset
or errors.

## Project structure

```
src/
  data/        breed standards, food catalog, store prices, vets, care guides
  lib/         weight assessment, calories, assistant, reminders, storage
  context/     PetContext — app state over localStorage
  components/  layout, nav, pet switcher, disclaimer, shared UI
  pages/       Dashboard, Pets, Diet, Weight, Food, Assistant, Shop, Vets,
               Reminders, Guides
```
