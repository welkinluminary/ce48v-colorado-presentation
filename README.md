# CE48V Group 4 — V4 classroom beta (21 slides)

A static GitHub Pages presentation based on the V3 beta. No external database or build step is required.

## Update safely
1. Keep `backup-v1` intact. Create a new branch, e.g. `backup-v3`, from the currently published `main` before uploading.
2. Extract the V4 update ZIP. Upload its **contents** (not the outer ZIP or folder) to `main` in the existing repo root, preserving `js`, `css`, and `assets` paths. Do not delete existing assets. This is a delta package, so it assumes V3 beta has already been deployed.
3. Commit; wait for GitHub Actions / Pages deployment to turn green. Refresh the existing Pages URL with Ctrl+F5. The cover should show 01 / 21.
4. Open the presenter QR privately (Show presenter QR), scan it, then hide it before projecting to the class. The separate Audience QR can be projected. A new page refresh creates a new room and clears votes.
5. Verify both screens show the same current slide. Test map, focus, laser and voting before the presentation.

## Slides and speech notes
- 1 cover; 2–5 Hazal; 6–11 Sema; 12–13 Enes; 14–21 Deniz Ada.
- Edit `js/speaker-notes.js`. Stable keys `ada-0` through `ada-7` are empty placeholders; replace empty quotes with English text (use backticks for multiline text), leaving keys unchanged. Save/commit, refresh the presenter remote. Sources are in SPEAKER_SOURCES. Speaking duration is estimated at 115 words/minute, excluding bracketed stage directions.
- Speaker notes are not displayed in Audience Mode, but this is a public static website: the source JS remains downloadable by anyone with access to the repo/site. Do not put private material in it.

## Presenter and audience
- Presenter: speech notes → live slide preview / laser → parameter controls → map inspection → fixed bottom navigation. Preview is a locally rendered, state-synchronized copy, not a video stream. It follows slide, figures, reveal and key controls. Square magnifier is fixed at 1.55×; click/tap an inspect target again to close.
- Audience: shows the active question title and only relevant interactive widgets, not the full projected slide; uses independent local sliders and figure inspection. Does not send slide-navigation commands. Use the Audience QR, not the presenter QR.
- Sema's slide 6: Start the BEFORE poll, close/show results, reveal failure severity, start AFTER poll, close/show results. Slide 10: start trade-off poll. Votes are held in the host's memory; one vote per participant browser-session ID per poll, changeable while open. This is classroom interaction, not a secure election or a durable database. The presenter can reset results.
- No TURN credentials are configured. PeerJS requires working internet/WebRTC; many devices or restricted mobile/Wi-Fi networks may fail. BroadcastChannel fallback works only between same-origin tabs of the same browser. If necessary use hand-raising and keyboard navigation. Speaker notes and slides work independently of polling once the assets are available.
- Map uses the original map's natural coordinates, bounded pan/zoom, and illustrative question stops; the river trace is a hand-aligned approximation, not GIS data. Hazal's uploaded .gif is a single PNG frame; V4 preserves the map image and animates the route/station highlights via SVG.
- Original Shiny app screenshot is available offline with the site assets; the optional external app link requires internet, and its availability is not guaranteed. Some browsers block programmatic opening from a remote event; use the on-screen link if needed.
- Keyboard: arrows/space navigation, M map, R reveal, Z magnifier, F fullscreen, Esc close. Fullscreen requires computer interaction.

## V4 additions
- Open the large audience-only QR from the cover, HUD, presenter remote, or Q keyboard shortcut. Close it before continuing.
- Classroom A/B example uses explicitly invented values with a 600 KAF average annual shortage target (8 identical successful futures; A failures 650/700 KAF, B failures 2,000/3,000 KAF). Not actual paper results. The first poll offers “Not enough information”. The second exposes failure sizes.
- All four speakers can be edited in `js/speaker-notes.js`; maintain existing keys. Deniz Ada’s eight speech placeholders remain empty.
- Audience vote receipts are returned by the host; real devices still require a connectivity test.

## Previous V3 verification
All changed JS files and inline HTML scripts were checked for syntax. The 21 slides were rendered at 1440×900 and 1280×720 in an inline headless browser test with embedded assets. Host vote counting and changing an existing vote were exercised using a simulated BroadcastChannel, and reveal navigation was checked. Ordinary browser navigation and real cross-device WebRTC were blocked by the environment, so no claim is made that deployment, real QR scans or full classroom simultaneous connection have been verified. Test on the actual phone and classroom computer.

## Academic notes
All course plots in Deniz Ada's section are saved notebook outputs. The parallel-coordinates and 500 SOW demos and scenario-discovery graphic remain explicitly conceptual. Real Figure 5–8 screenshots support Sema's analysis. 25% storage refers to the study period, not today's conditions. Q10 follows Lecture 8: Main Engineering Lesson; PLS (Plain Language Summary) is a plausible but unconfirmed interpretation of the instructor's spoken abbreviation.

## V4 verification
The browser tests used a local headless Chromium render with mocked session transport. Tested audience local sliders, vote receipt, two participants, vote change, second poll, reveal retention, and final thank-you. No actual Edge or cross-device WebRTC test was performed. The cover can be vertically tight at 720p; use F11 or 100% zoom if needed.

## V4.1 Final Polish
Requires a working V4 (or install the cumulative package over V2). 22 slides: one Q3 conceptual introduction added; Q4 Figure 8 and Q7 Tutorial 6 experiment are additional reveal stages, not extra slides. Q1–Q10 navigation uses first slide per question; audience shows the question and local figure. Original GIFs are extracted from Group 4 Bonham Animated v2 (3), slides 3, 8, 24; original Figure 8 from slide 16. Hamit group's Red River animations are a visual reference only, not reproduced as Colorado geography.
Speaker notes remain in `js/speaker-notes.js` keyed by slide ID. Edit the strings, not the IDs. Deniz Ada's `ada-0` to `ada-7` are deliberately empty until approved. Hazal and Enes scripts are retained, with an optional visual cue for Hazal.
Original app opens as an external link; use the existing Figure 4 screenshot if unavailable. Live multi-device testing must be done in class.

## V4.2.1 bugfix
23 slides; new Hazal photograph after the drought reveals. Upload all files in this patch, including the four media files, retaining folder names. Cache version 4.2.1. Press Start round 2 to automatically reveal failure sizes and open the second poll. Show audience QR is in the bottom remote panel. Speaker notes remain editable by stable key.

## V4.3 — Türkiye application (24 slides)
- Based on the supplied V4.2.1 repository, not the older delta ZIP. Back up main as `backup-v42` before uploading. Upload the update contents preserving paths; do not delete existing assets.
- New slide 23 (`ada-turkiye`, Q9) before Q10 wrap-up. Deniz Ada presents it; Hazal and Enes notes preserved, Sema adds a brief dice-exercise bridge. Other Deniz Ada placeholders remain editable in `js/speaker-notes.js`.
- The Turkish map uses a Natural Earth public-domain country outline and approximate point markers, not basin boundaries. The case pictograms are conceptual.
- Published evidence: Ayten, Değirmencioğlu & Kimence (2017), https://doi.org/10.31807/tjwsm.299253 (drought scenario water potential, not current storage); Kocabaş Sirkeci (2016), https://hdl.handle.net/11527/13027 (REALM + PROMETHEE/GAIA; four rules, nine measures; ranked wastewater reuse first, seepage reduction second, licensed demand restrictions third, flood control fourth); Ministry SYGM allocation plans https://www.tarimorman.gov.tr/SYGM/Sayfalar/Detay.aspx?SayfaId=10. See also https://scd.csb.gov.tr/scd-sureci-yurutulenler-i-88863 for the 2026 Seyhan River Basin Management Plan strategic assessment listing.
- Other cases: MTA https://www.mta.gov.tr/arastirmalar/jeoloji-arastirmalari/obruk-arastirmalari1 ; ŞUSKİ https://www.suski.gov.tr/sayfa/ataturk-baraji ; AYGM https://aygm.uab.gov.tr/projeler/kanal-istanbul/ ; DMM bulletin 172 https://www.iletisim.gov.tr/images/uploads/dosyalar/Dezenformasyon_Bulteni_Sayi_172.pdf. Sazlıdere is a contested water-security/infrastructure decision; no forecast of project impacts is asserted.
- XLRM, multi-metric stress-testing, CART (Sunkara et al., 2023) and adaptive triggers (Murgatroyd & Hall, 2021) are proposed extensions, not verified implementations in the two Seyhan studies. No claim that their methods reproduce Bonham (2024). The classroom dice icon symbolizes uncertainty, not known equal probabilities for real-world futures.
