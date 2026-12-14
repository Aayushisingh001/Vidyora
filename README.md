# Vidyora
Read less. Understand more. A local-first document intelligence prototype by Aayushi Singh.

## Run / deploy
Upload the extracted contents to a GitHub repository (include hidden .github directory). Settings → Pages → Deploy from a branch → main → /(root) → Save. Open the published URL. For local development run `python -m http.server 8000` and visit localhost:8000. No npm install required. Run `node --test engine.test.mjs` with Node 22.

## Features and limits
Extractive summaries, BM25 keyword search with page references, keyword extraction, vocabulary comparison, cloze cards with session-only review scheduling, text export. PDF.js is fetched from jsDelivr on demand; PDF extraction requires network access and is not OCR. TXT and pasted text use the cached app offline after first successful load. No generative AI, semantic embeddings, persistent study history or contradiction detection. Results are heuristic, not guaranteed accurate. Browser integration and live deployment require verification. Do not use confidential PDFs unless you trust the external library. No document uploads or analytics are implemented.
