# JEE Chemistry Notes (Astro Starlight)

Original JEE Main Chemistry study notes built with **Astro Starlight**, **KaTeX + mhchem** (`\ce{...}`), Pagefind offline search, dark/light mode, mobile-friendly tables/math, and verified RDKit/Matplotlib diagrams.

**Copyright boundary:** Only original notes, formulas, traps, and diagrams are published in `src/`. Questions are referenced strictly by ID (`Ch01-Q01`–`Ch01-Q73`, `Ch01-B01`–`Ch01-B09`). Source PDFs and full worked solutions live in `private/` and are excluded by `.gitignore`.

## Local Setup & Build

```bash
npm install
npm run dev      # local preview at http://localhost:4321/jee-chemistry-notes/
npm run build    # production build into ./dist
npm run preview  # test the built ./dist locally
```

## Verify `.gitignore` Before First Commit

```bash
git init
git status --ignored
git add .
git status   # Confirm NO private/ files and NO *.pdf files are staged
git commit -m "Chapter 1 complete: all 6 patterns (82/82 items verified)"
```
