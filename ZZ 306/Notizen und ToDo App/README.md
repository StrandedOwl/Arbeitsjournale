# 📝 Notizen und ToDo App

Eine moderne Web-App zum Erstellen, Verwalten und Organisieren von **Notizen** und **ToDos**.
Die App nutzt ein modernes Frontend-Setup mit **Vite**, **TypeScript**, **React**, **Tailwind CSS** und **Supabase** als Backend.

---

## ✨ Features

- Notizen erstellen, bearbeiten und löschen
- ToDos verwalten (inkl. Status)
- Saubere, schnelle Benutzeroberfläche
- Serverloses Backend mit Supabase
- Edge Function für AI-gestuetzte Textumwandlung
- Responsive Design
- Moderne Toolchain (Vite + TypeScript)

---

## 🧠 Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- PostCSS

### Backend

- Supabase (Auth + Database)
- Supabase Edge Functions
- SQL Migrations

### Tooling

- ESLint
- Bun / npm
- Vite Config
- Tailwind Config

---

## 📂 Projektstruktur

```
Notizen und ToDo App/
├─ public/
├─ src/
│  ├─ pages/
│  │  ├─ Notes.tsx
│  │  ├─ Todos.tsx
│  │  └─ NotFound.tsx
│  └─ ...
├─ supabase/
│  ├─ functions/
│  │  └─ ai-convert/
│  └─ migrations/
├─ index.html
├─ package.json
├─ tailwind.config.ts
├─ vite.config.ts
└─ README.md
```

---

## ⚙️ Installation

### Voraussetzungen

- Node.js (empfohlen: aktuelle LTS)
- npm oder bun
- Supabase Account

### Setup

1. Repository klonen
2. Abhaengigkeiten installieren
3. Projekt starten

```
npm install
npm run dev
```

oder mit bun:

```
bun install
bun run dev
```

---

## 🔐 Environment Variablen

Lege eine `.env` Datei im Root an:

```
VITE_SUPABASE_URL=deine_supabase_url
VITE_SUPABASE_ANON_KEY=dein_anon_key
```

---

## 🗄️ Supabase

### Datenbank

- Tabellen werden ueber SQL Migrations verwaltet
- Alle Migrations befinden sich unter `supabase/migrations`

### Edge Functions

- `ai-convert`: Verarbeitet Texte serverseitig
- Geschrieben in TypeScript
- Laeuft direkt auf Supabase Edge Runtime

---

## 🚀 Deployment

- Frontend kann auf Vercel, Netlify oder aehnlichen Plattformen deployed werden
- Supabase uebernimmt Auth, Database und Functions
- Keine eigene Server-Infrastruktur notwendig

---

## 🎯 Ziel des Projekts

Dieses Projekt dient als:

- Lernprojekt fuer moderne Webentwicklung
- Grundlage fuer weitere Features
- Saubere Basis fuer echte Produktivnutzung

---

## 🧩 Moegliche Erweiterungen

- Benutzer-Authentifizierung
- Kategorien oder Tags fuer Notizen
- Suche und Filter
- Offline Support
- Dark Mode
- Teilen von Notizen
