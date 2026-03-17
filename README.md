# ParkSwap MVP

A GitHub-ready MVP for a student parking handover platform inspired by the Monash University parking problem.

## Idea
ParkSwap helps students coordinate parking handovers in busy university car parks. Instead of relying only on the car park board that shows rough availability, drivers can publish that they are leaving soon and other students can claim that spot before driving around multiple levels.

## Why this project is useful
At large university car parks, official availability numbers often become outdated instantly because:
- multiple entrances feed traffic into the same structure
- students circle between levels
- a spot can disappear before someone reaches it
- congestion builds up inside the car park

This MVP explores a crowdsourced alternative.

## Features in this demo
- driver profile with points and reliability score
- list a parking spot that will be free soon
- filter spots by parking zone
- claim and release a listed spot
- simple live handover board by level
- localStorage persistence so the demo keeps state between refreshes

## Tech stack
- React
- TypeScript
- Vite
- CSS
- Lucide React icons

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## What makes it a good recruiter project
This project shows:
- product thinking around a real campus problem
- UI design for a marketplace-style interaction
- state management in React
- TypeScript component structure
- ability to take an idea from pain point to MVP

## Future improvements
- real authentication
- live map integration
- QR or geolocation verification for spot handovers
- queueing system instead of single claimant
- backend with Firebase or Supabase
- push notifications
- admin dashboard for university analytics

## Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### List a Spot
![List Spot](./screenshots/list.png)

### Claim a Spot
![Claim Spot](./screenshots/claim.png)
