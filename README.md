# CE48V Group 4 — Bonham et al. (2024), revised web presentation

This version contains 19 slides: the original cover, Hazal (2–5), Sema (6–9), Enes (10–11), and Deniz Ada (12–19). It preserves Enes's supplied two-slide speaking sequence. The new Deniz Ada section follows the requested eight-slide outline. All course plots included in the revised section are embedded notebook outputs, not recreated results. The cLHS and parallel-coordinates demos and proposed scenario-discovery graphic are explicitly schematic.

## Deploy on existing GitHub Pages
1. Back up the existing repo or commit it before replacement.
2. Unzip; upload the contents of this folder (index.html, remote.html, css/, js/, assets/) at the root of the existing repository, replacing matching files. Commit the update and allow GitHub Pages to publish the commit.
3. Open the presentation page; refresh (Ctrl+F5) and scan the newly generated QR. Do not reuse an old room code.
4. Wait for the host and phone to both say Connected before presenting.
5. Check Next/Back, Landsat, Mead, 463→4, replay/pause, map, focus and progressive reveal from the actual phone.

## Controls
- Keyboard: arrows/space (navigation), M (map), R (reveal next), Z (toggle magnifier), F (fullscreen), Esc (close figure/map).
- Remote dynamically receives current slide, total slide count, and available controls. Inspect opens the selected figure; Close figure exits it. Magnifier and Laser are separate modes. Hover focus is optional and highlights a card after a short dwell; Focus hovered card opens it explicitly. Map mode exposes station controls. SOW replay runs at approximately 11 seconds on Normal and 22 seconds on Slow.
- PeerJS status changes to Connected only after the data channel opens; the remote retries and displays errors. Public PeerJS still requires internet and a compatible WebRTC network. Same-origin browser tabs can use BroadcastChannel as a local fallback; it does NOT work across devices. No TURN server credentials are configured. If mobile network restrictions prevent WebRTC, test another Wi-Fi or configure an authorized TURN service. Fullscreen must be started on the presentation computer (browser user-gesture restriction).

## Academic notes
- Notebook T4 Part 3 saved values: max power found 868.6 MWh/day at 90.5% irrigation reliability; highest irrigation reliability found 96.19% at 859.6 MWh/day. Older PPTX values reflect another reported run and are not mixed with these plots.
- Sunkara et al. (2023), DOI 10.1029/2022EF003469, Table 1 / Figure 7 / section 3.6: 12 actor-sector combinations (environmental flows proxy tribal interests), sensitivity to metric selection, CART. Murgatroyd & Hall (2021), DOI 10.1029/2020WR028117, Figure 1: observable indicators, optimized adaptation thresholds, dynamic testing. These are real paper figures, not generated diagrams.
- Q10 uses the instructor's Document Analysis wording, Main Engineering Lesson. PYY is not confirmed. Sunkara has a Plain Language Summary (PLS), which may be what was meant, but this cannot establish the instructor's oral wording.
- The actual app is linked and original Activity Log page can be inspected. A live recording was not captured; the linked site requires internet.

## Verification / remaining work
JS syntax checked and all 19 slides instantiated in an inline headless browser test, with local navigation/state, map, focus, filtering and reveal checks. The environment blocked ordinary browser URL navigation, so cross-device PeerJS connection, real QR scan and deployment have not been tested. Verify on the actual projector and phone. Other speakers' final requested changes have not been supplied; their sections were retained except for targeted factual wording and general interaction updates.
