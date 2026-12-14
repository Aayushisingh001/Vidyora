# Vidyora
Read less. Understand more. A local-first document intelligence prototype by Aayushi Singh.


![Release](https://img.shields.io/github/v/release/Aayushisingh001/Vidyora)
![Tests](https://github.com/Aayushisingh001/Vidyora/actions/workflows/tests.yml/badge.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E)
![Privacy](https://img.shields.io/badge/Privacy-Local%20First-00897B)
[![Live App](https://img.shields.io/badge/Live-Launch%20Vidyora-2563EB)](https://aayushisingh001.github.io/Vidyora/)


## Run / deploy
Upload the extracted contents to a GitHub repository (include hidden .github directory). Settings → Pages → Deploy from a branch → main → /(root) → Save. Open the published URL. For local development run `python -m http.server 8000` and visit localhost:8000. No npm install required. Run `node --test engine.test.mjs` with Node 22.

## Features and limits
Extractive summaries, BM25 keyword search with page references, keyword extraction, vocabulary comparison, cloze cards with session-only review scheduling, text export. PDF.js is fetched from jsDelivr on demand; PDF extraction requires network access and is not OCR. TXT and pasted text use the cached app offline after first successful load. No generative AI, semantic embeddings, persistent study history or contradiction detection. Results are heuristic, not guaranteed accurate. Browser integration and live deployment require verification. Do not use confidential PDFs unless you trust the external library. No document uploads or analytics are implemented.
