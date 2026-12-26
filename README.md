# ALGHAID — A World That Started With You

A responsive bilingual (English/Arabic) romantic microsite made for Alghaid.

## Open locally
Open `index.html` in a browser. For best results, use a local static server from this folder:
`python3 -m http.server 8000`

## Publish publicly
1. Create a free account at https://vercel.com/ or https://pages.cloudflare.com/
2. Upload this project folder (or connect a Git repository containing these files).
3. Deploy as a static site. No build command is required.
4. Share the generated HTTPS URL.

## Music
`Sweet.mp3` is bundled locally and plays inside the page after the visitor presses **ENTER MY WORLD**. It loops automatically and continues while navigating between sections. The mini-player button and top sound control pause/resume playback. No Spotify account, embed, or external player is required.

The bundled MP3 is approximately 4 minutes and 52 seconds long. Make sure you have the rights needed to host and share the recording if you publish the site publicly.

## Story details included
- The first private message and beginning of the story: 18 September 2026.
- The Spotify voice-chat ad, her sharing her account, and the playlist detail.
- The 100-day milestone on 26 December 2026.
- An inclusive live counter: 18 September 2026 is day 1, so the count continues beyond day 100.
- Details you said matter to you: her openness, comfort speaking freely with you, occasional shyness, and the fact that you keep finding your way back after disagreements.
- The letter expresses that she feels like home and family, that she is one of the dearest people in your life, and that you may not always express the full depth of what you feel.

## Files
- `index.html` — page structure and bilingual story/letter
- `styles.css` — responsive cinematic design
- `script.js` — language switch, reveal effects, native audio controls, and day counter
- `alghaid-portrait.jpeg` — supplied portrait
- `Sweet.mp3` — bundled audio file
