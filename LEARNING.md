# Learn by building
1. Architecture: index.html defines controls, app.mjs connects them, engine.mjs contains pure functions. Separation makes testing easier.
2. Design: style.css uses navy-to-teal gradient, ivory reading space and gold emphasis. Visual hierarchy and grouping reduce clutter; colour associations are not universal. Keyboard focus is visible. Exercise: change accent and check contrast.
3. Parsing: app.mjs extracts PDF text page by page; engine.mjs splits passages and tokenises words. Exercise: search a two-page PDF and verify the page.
4. BM25: engine.mjs search() rewards rare matching terms, saturates term frequency and normalises passage length. It is lexical, not semantic. Exercise: compare synonym and exact-word queries.
5. Extractive NLP: summary() ranks original sentences; no generated facts. compare() uses Jaccard vocabulary overlap, not meaning. Exercise: compare paraphrases.
6. Learning: cards() blanks a keyword; review() doubles successful intervals. Active recall and spacing support retention; this simple scheduler is not validated as personalised pedagogy. Progress is held in memory only.
7. Offline: sw.js caches the application shell, not documents or the external PDF library. Exercise: load once online, then test pasted text offline.
8. Testing: engine.test.mjs verifies pure functions. GitHub Actions runs them on pushes. Browser testing is separate.
Interview: Why BM25 instead of embeddings? Smaller footprint, explainable ranking, no model download; weaker synonym matching. Why local processing? Lower hosting costs and fewer data transfers, but external dependencies still require trust.
