# CE48V Group 4 — V3 classroom beta (21 slides)

A static GitHub Pages presentation based on the V2 beta. No external database or build step is required.

## Update safely
1. Keep `backup-v1` intact. Create a new branch, e.g. `backup-v2`, from the currently published `main` before uploading.
2. Extract the V3 update ZIP. Upload its **contents** (not the outer ZIP or folder) to `main` in the existing repo root, preserving `js`, `css`, and `assets` paths. Do not delete existing assets. This is a delta package, so it assumes V2 beta has already been deployed.
3. Commit; wait for GitHub Actions / Pages deployment to turn green. Refresh the existing Pages URL with Ctrl+F5. The cover should show 01 / 21.
4. Open the presenter QR privately (Show presenter QR), scan it, then hide it before projecting to the class. The separate Audience QR can be projected. A new page refresh creates a new room and clears votes.
5. Verify both screens show the same current slide. Test map, focus, laser and voting before the presentation.

## Slides and speech notes
- 1 cover; 2–5 Hazal; 6–11 Sema; 12–13 Enes; 14–21 Deniz Ada.
- Edit `js/speaker-notes.js`. Stable keys `ada-0` through `ada-7` are empty placeholders; replace empty quotes with English text (use backticks for multiline text), leaving keys unchanged. Save/commit, refresh the presenter remote. Sources are in SPEAKER_SOURCES. Speaking duration is estimated at 115 words/minute, excluding bracketed stage directions.
- Speaker notes are not displayed in Audience Mode, but this is a public static website: the source JS remains downloadable by anyone with access to the repo/site. Do not put private material in it.

## Presenter and audience
- Presenter: speech notes → parameter controls → laser/preview → fixed bottom navigation. Preview is a locally rendered, state-synchronized copy, not a video stream. It follows slide, figures, reveal and key controls. Square magnifier is fixed at 1.55×; click/tap an inspect target again to close.
- Audience: follows slide selection and reveal; uses independent local sliders and figure inspection. Does not send slide-navigation commands. Use the Audience QR, not the presenter QR.
- Sema's slide 6: Start the BEFORE poll, close/show results, reveal failure severity, start AFTER poll, close/show results. Slide 10: start trade-off poll. Votes are held in the host's memory; one vote per participant browser-session ID per poll, changeable while open. This is classroom interaction, not a secure election or a durable database. The presenter can reset results.
- No TURN credentials are configured. PeerJS requires working internet/WebRTC; many devices or restricted mobile/Wi-Fi networks may fail. BroadcastChannel fallback works only between same-origin tabs of the same browser. If necessary use hand-raising and keyboard navigation. Speaker notes and slides work independently of polling once the assets are available.
- Map uses the original map's natural coordinates, bounded pan/zoom, and illustrative question stops; the river trace is a hand-aligned approximation, not GIS data. Hazal's uploaded .gif is a single PNG frame; V3 preserves the map image and animates the route/station highlights via SVG.
- Original Shiny app screenshot is available offline with the site assets; the optional external app link requires internet, and its availability is not guaranteed. Some browsers block programmatic opening from a remote event; use the on-screen link if needed.
- Keyboard: arrows/space navigation, M map, R reveal, Z magnifier, F fullscreen, Esc close. Fullscreen requires computer interaction.

## Verification
All changed JS files and inline HTML scripts were checked for syntax. The 21 slides were rendered at 1440×900 and 1280×720 in an inline headless browser test with embedded assets. Host vote counting and changing an existing vote were exercised using a simulated BroadcastChannel, and reveal navigation was checked. Ordinary browser navigation and real cross-device WebRTC were blocked by the environment, so no claim is made that deployment, real QR scans or full classroom simultaneous connection have been verified. Test on the actual phone and classroom computer.

## Academic notes
All course plots in Deniz Ada's section are saved notebook outputs. The parallel-coordinates and 500 SOW demos and scenario-discovery graphic remain explicitly conceptual. Real Figure 5–8 screenshots support Sema's analysis. 25% storage refers to the study period, not today's conditions. Q10 follows Lecture 8: Main Engineering Lesson; PLS (Plain Language Summary) is a plausible but unconfirmed interpretation of the instructor's spoken abbreviation.
