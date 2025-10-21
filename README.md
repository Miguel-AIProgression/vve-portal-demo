# VVE Portal Demo

Een moderne, cleane frontend demo voor een VVE (Vereniging van Eigenaars) portaal waar polissen per pand beheerd kunnen worden en bewoners vragen kunnen stellen via een RAG-systeem.

## Functionaliteiten

### 1. Dashboard
- Overzicht van alle panden en hun verzekeringen
- Statistieken: totaal aantal polissen, jaarlijkse premies, verlopende polissen
- Waarschuwingen voor binnenkort verlopende verzekeringen
- Gegroepeerd per pand met details over elke polis

### 2. Polisdetails
- Uitgebreide informatie per verzekering
- Polisgegevens, financiële details, looptijd
- Pandinformatie
- Documenten overzicht met download functionaliteit (mock)
- Acties zoals contact opnemen met verzekeraar en schade melden

### 3. Vragen & Antwoorden (RAG)
- Bewoners kunnen vragen stellen over hun verzekeringen
- AI-gestuurde antwoorden op basis van polisdocumenten (gesimuleerd)
- Geschiedenis van eerdere vragen en antwoorden
- Optie om vragen te koppelen aan specifieke panden

## Demo Data

De applicatie bevat mock data voor:
- **3 panden** aan de Keizersgracht 123 (Units A, B, C)
- **9 polissen** verdeeld over de panden:
  - Opstalverzekering
  - WA-verzekering
  - Glasverzekering
  - Aansprakelijkheidsverzekering
- **4 voorbeeldvragen** met antwoorden

## Technologie Stack

- **Framework**: Next.js 15 (App Router)
- **TypeScript**: Voor type-safety
- **Styling**: Tailwind CSS
- **UI**: Modern, clean design met responsive layout

## Installatie & Gebruik

### Vereisten
- Node.js 18 of hoger
- npm

### Starten

1. Installeer dependencies:
```bash
npm install
```

2. Start de development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in je browser

### Build voor productie

```bash
npm run build
npm start
```

## Project Structuur

```
vve-portal-demo/
├── app/
│   ├── layout.tsx          # Root layout met navigatie
│   ├── page.tsx             # Dashboard pagina
│   ├── polis/
│   │   └── [id]/
│   │       ├── page.tsx     # Detail pagina per polis
│   │       └── not-found.tsx # 404 pagina
│   └── vragen/
│       └── page.tsx         # Q&A pagina
├── components/
│   └── Navigation.tsx       # Navigatie component
├── data/
│   └── mockData.ts          # Mock data voor demo
├── types/
│   └── index.ts             # TypeScript type definities
└── README.md
```

## Features Overzicht

### Dashboard
- Real-time overzicht van alle verzekeringen
- Visuele indicatoren voor status (actief, verlopend, verlopen)
- Gegroepeerd per pand voor overzichtelijkheid
- Klikbare poliskaarten met belangrijkste informatie

### Polis Details
- Volledige polisgegevens inclusief verzekeraar, polisnummer, type
- Financiële informatie (premie, dekking)
- Looptijd en belangrijke datums
- Document management (PDF downloads)
- Quick actions (contact, schade melden)

### RAG Q&A Systeem (Gesimuleerd)
- Intelligente vraagbeantwoording
- Contextbewuste antwoorden op basis van polistype
- Vragen kunnen gekoppeld worden aan specifieke panden
- Visuele feedback tijdens verwerking
- Historie van alle vragen en antwoorden

## Toekomstige Uitbreidingen

Voor een productieversie zou de demo uitgebreid kunnen worden met:

- **Supabase integratie** voor echte database opslag
- **Authenticatie** voor verschillende gebruikersrollen (bewoners, beheerders)
- **Echte RAG implementatie** met OpenAI of andere LLM providers
- **Document upload** functionaliteit
- **E-mail notificaties** voor verlopende polissen
- **PDF generatie** voor rapporten
- **Zoek- en filterfunctionaliteit**
- **Export functies** (Excel, PDF)
- **Dashboard analytics** met grafieken

## Licentie

Dit is een demo project.
