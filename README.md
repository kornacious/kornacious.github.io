# Liberty City VR website

A buildless, responsive project website for **Liberty City VR 0.9.16 Release Candidate** and decoupled **Setup & Launcher 1.2.0** (`launcher-v1.2.0`), prepared for GitHub Pages at https://kornacious.github.io/.

## Preview

With Node.js installed, run from this directory:

```sh
node tools/preview.mjs
```

Open http://127.0.0.1:4173/. Stop with Ctrl+C. No package installation or build is needed. Opening index.html directly also works.

## Content and theme

- index.html contains the project overview, project history, features, platform status, credits and build guidance.
- styles.css uses a GTA III menu-inspired slate-violet, golden-yellow and muted-green palette, with self-hosted Oswald typography.
- site.js handles shared project links, independent galleries and the enlarged-image dialog.
- galleries.js lists the screenshot order and individual accessible descriptions.
- assets/favicon.svg is a padded LC monogram. Its versioned link in the HTML refreshes the previous cached icon.

Quest 3 and Windows PCVR share release-candidate status. The 0.9.5 Windows playthrough covered the main story, all payphone missions and off-road missions with Original Xbox assets and Upstate Liberty enabled. Standalone Pico 4 is experimental with initial hardware validation (PICO OS 5.13.8: clean boot, first mission completion and save reloading across restarts); standalone Pico 4 Pro and Quest 2 installations remain experimental pending hardware validation; Linux PCVR remains experimental pending a native retest of the mission fixes. The latest README, CHANGELOG, LAUNCHER_CHANGELOG and PLATFORMS documentation in the main project are the sources of truth.

The overview presents the cumulative feature set across missions and controls, presence and sound, and visuals, mods and launcher tools. Game release notes (`v0.9.16`) and decoupled Setup & Launcher release notes (`launcher-v1.2.0`) are linked separately. Slim offline Setup deploys the Universal Launcher (with optional separate PCVR and Standalone storage folders), which downloads lean PCVR release archives or builds standalone APKs locally from GitHub's release source archive. All users supply their own GTA III PC files (from Steam or the original CD version) or Original Xbox US 1.0 disc image.

## Screenshot galleries

All 49 supplied screenshots are used. Original files are preserved: the complete collection is about 10.0 MB, and only the current image in each gallery loads as its section approaches the viewport. There is no autoplay or eager download of the whole collection.

| Folder | Images | Order |
| --- | ---: | --- |
| assets/screenshots/hero | 15 | hero0 through hero14 |
| assets/screenshots/combat | 6 | combat1 through combat6 |
| assets/screenshots/driving | 10 | driving1 through driving10 |
| assets/screenshots/presence | 2 | presence1 through presence2 |
| assets/screenshots/audio | 3 | audio1 through audio3 |
| assets/screenshots/visuals | 6 | visuals1 through visuals6 |
| assets/screenshots/launcher | 7 | launcher1 through launcher7 |

Each gallery uses a **1:1 image frame**. Square gameplay captures fill it; landscape launcher captures are letterboxed with object-fit: contain, preserving their full interface. The underlying files retain their original dimensions and compression. Clicking a screenshot opens the larger viewer, which offers previous/next controls and a link to the original. Left/right keyboard keys navigate the focused gallery or open viewer. Escape closes the viewer and returns focus to its opening link. Galleries wrap at both ends and maintain independent positions.

To add or replace an image, place it in the matching folder and edit that category's entries in galleries.js. Each entry needs src and a meaningful alt description. Update the first image, caption and initial count in index.html too, so the no-JavaScript fallback stays consistent. Without JavaScript, the first screenshot in each category remains visible and links directly to the original; gallery controls stay hidden. The old generated SVG screenshot placeholders have been removed.

Use captions to identify target, asset profile and optional effects when known. Do not infer target-specific appearance or performance from an unidentified capture. Review new screenshots for private identifiers before publication. These files are presentation screenshots, not playable game data.

## Sources and credits

- Main project: https://github.com/kornacious/liberty-city-vr
- Game release notes (0.9.16): https://github.com/kornacious/liberty-city-vr/blob/main/CHANGELOG.md#0916--release-candidate
- Setup & Launcher release notes (1.2.0): https://github.com/kornacious/liberty-city-vr/blob/main/tools/LAUNCHER_CHANGELOG.md#120
- UnflatVR project tracking: https://unflatvr.com/game/quest/liberty-city-vr-kornacious/
- Setup guide: https://github.com/kornacious/liberty-city-vr/blob/main/tools/setup/README.md
- Platform scope: https://github.com/kornacious/liberty-city-vr/blob/main/docs/PLATFORMS.md
- Vice City VR foundation: https://github.com/dubrovskiy-yevhen-stakelogic/vice-city-vr-quest
- Full-body IK fork: https://github.com/whachuvr/vice-city-vr-quest
- Historical context: https://www.rockstargames.com/newswire/article/3933o7ko43o839/grand-theft-auto-the-trilogy-the-definitive-edition-and-more-coming-so?ssl=1
- Original release anniversary: https://www.rockstargames.com/videos/45r58989?resolution=720p

Content was reconciled with local project documentation on December 18, 2026. The 25-year reference marks October 22, 2026; it is not a live age counter. No current player-count claim is made.

## Verification

Checked locally on Windows on November 22, 2026. All seven galleries passed previous/next wraparound checks. Enlarged-image navigation stayed synchronized with the inline gallery; keyboard left/right navigation, Escape dismissal and focus return passed. Layouts at 320, 390, 768 and 1280 pixels had no horizontal overflow, with square frames in every category. All seven current images loaded and browser logs contained no warnings or errors. All 47 screenshot URLs and six page/code/icon/font URLs returned HTTP 200. JavaScript syntax, local references, HTML ID uniqueness and CSS brace checks passed. The no-JavaScript first-image fallback is retained in the HTML. No game compilation or deployment was needed.

## GitHub Pages publication

Before committing or publishing, follow the main project's device privacy instructions in AGENTS.md and tools/PRIVACY.md. The site repository uses the main branch. For branch-based GitHub Pages publishing, select main and / (root) in Settings > Pages. The .nojekyll file keeps the site static.

## Asset notices

Oswald is self-hosted from Google Fonts; its SIL Open Font License and copyright notices are in assets/fonts/OFL.txt. Screenshots were supplied by the maintainer. The theme and LC favicon are website assets, not extracted game branding. GTA and related names belong to their owners, and the page carries an unofficial-project disclaimer. No blanket license is granted here for game imagery, third-party names or linked project code.
