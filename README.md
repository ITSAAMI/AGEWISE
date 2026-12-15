# AGEWISE

**Discover Your Generation. Understand Your Journey.**

AGEWISE is a React Native & Expo mobile application built with a **minimal white and blue** design system that turns a user's Date of Birth into an accurate, research-informed age, generation, life-stage, and personal decision-making experience—processed 100% locally on-device with no sign-up or backend required.

---

## Key Features

- **Calendar-Accurate Age Engine** — Strict calendar validation (leap years, invalid month/day counts, future-date rejection) and exact age calculation (`years`, `months`, `days`), total days lived, and next-birthday countdown.
- **Configurable Generation Taxonomy** — Working demographic boundaries (`Silent Generation` 1928–1945 through projected `Generation Beta` 2025–2039, plus pre-1928 support) with automatic ±2 year boundary/cusp proximity notes.
- **Independent Life-Stage Classification** — Separate 8-stage lifespan model (`0–12 Childhood` through `75+ Senior Years`) with age-appropriate, family-oriented guidance automatically enabled for children.
- **Balanced Insights & Transparency** — Every section labels its source basis (*Demographic Research*, *Broad Cohort Observation*, *Editorial Guidance*, or *Personalized to Your Answers*) and avoids treating stereotypes as personality verdicts.
- **7-Pillar Personalized Tips & Checkable Next Steps** — Filterable guidance across Career, Education, Financial Awareness, Technology, Personal Development, Relationships, and Health, plus interactive immediate actions.
- **Decision-Making Assistant** — Optional 4-question reflection (goals, focus area, target skill, biggest challenge) generating a tailored action blueprint.
- **Dedicated About & Methodology Tab** — Developer profile for **Syed Amir Hayat Kakakhel** alongside the full working birth-year table and clickable citations (Pew Research Center, U.S. Census Bureau, APA, McCrindle Research).

---

## Generation Classification Reference

| Generation | Working Birth Years |
| --- | --- |
| Silent Generation | 1928–1945 |
| Baby Boomers | 1946–1964 |
| Generation X | 1965–1980 |
| Millennials / Gen Y | 1981–1996 |
| Generation Z | 1997–2012 |
| Generation Alpha | 2013–2024 |
| Generation Beta | 2025–2039 *(projected)* |

---

## Tech Stack

- **Framework:** Expo SDK 58, React Native 0.88, React 19, TypeScript
- **Navigation:** Expo Router (file-based typed routes & native tabs)
- **Animations & Icons:** `react-native-reanimated`, `expo-symbols`, `expo-web-browser`
- **Build & Distribution:** EAS Build (`preview` profile configured for standalone signed Android Release `.apk`)

---

## Getting Started

```bash
# Install dependencies
npm install

# Run in Expo Go
npx expo start --go

# Typecheck & lint
npx tsc --noEmit
npx expo lint

# Build a standalone Android Release APK via EAS
npx eas-cli@latest build --platform android --profile preview
```

---

## Project Structure

```text
src/
  app/
    _layout.tsx          # Root theme provider & tab layout
    index.tsx            # AGEWISE discovery home screen
    about.tsx            # Developer profile & research methodology screen
  components/
    agewise/             # Reusable minimal white-and-blue UI components
    app-tabs.tsx         # Native bottom tab navigation (Discover / About)
    app-tabs.web.tsx     # Web navigation bar
  constants/
    minimal-theme.ts     # Minimal white with blue accent palette tokens
  data/
    generations.ts       # Configurable cohorts, themes & research sources
    life-stages.ts       # 8 life stages & 7-pillar guidance
    recommendations.ts   # Tip composition & Decision-Making Assistant engine
    developer.ts         # Developer profile metadata
  types/
    agewise.ts           # Core TypeScript interfaces
  utils/
    age-engine.ts        # Exact calendar math, validation & cusp detection
```

---

## Developer

**Syed Amir Hayat Kakakhel**
Software Engineer | Full-Stack Developer | Lecturer | AI Enthusiast
*Building software, exploring intelligent technologies, and sharing knowledge.*
