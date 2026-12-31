# Company story

A static page that turns a made-up company's filings into a year-by-year dashboard. No build step.

- `index.html`, `style.css`, `app.js`: the page (sample data is inside `app.js`)
- `filings.json`: the sample data, for download
- `ai-chats/`: exported AI conversations

Deploy: GitHub repo > Settings > Pages > Deploy from a branch > main, / (root).

Data choices: duplicates counted once, latest accounts used, missing years left blank, suspected unit error shown as filed with a warning.
