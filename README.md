# Kin

A calm, private friendship-management MVP. Kin keeps useful friend details, shared memories, upcoming birthdays, and explainable recommendations for who to reconnect with and what to do together.

## Included

- Friend profiles with birthday, first-meeting date and story, interests, and personal notes
- Explainable catch-up recommendations based on time apart, birthdays, and shared interests
- Searchable people directory and profile detail drawer
- Recent catch-up logging and chronological memory timeline
- Responsive desktop/mobile navigation
- Light and dark themes
- Browser-local persistence for prototype data

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## MVP data model

This version intentionally stores data in `localStorage` so the product can be evaluated without accounts or backend setup. A production next step would add authentication, encrypted cloud storage, reminder preferences, and calendar or messaging integrations.
