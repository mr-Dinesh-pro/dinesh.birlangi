# Glass Index · Dinesh Birlangi

A portfolio with nine chapters, optional space-travel sound, a 3D MacBook opening and closing, a ten-project gallery, and a project index. The opening portrait has a touch-responsive particle cutout; About uses an intentionally monochrome backdrop. A lightweight dotted Canvas grid reacts to the pointer. The site honors reduced-motion preferences.

## Run locally

Use Node.js 20.9+; Node 22 LTS is a good default.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck`, and `npm run build` to check the project. The build creates an `out/` folder for a static host. Serve it with a static HTTP server rather than opening the file directly.

## Personalize

Edit `app/content.ts` for bio, contacts, education, experience, projects, images, resume and audio. Use paths relative to `public/`, like `images/portrait.webp` or `projects/my-project.webp`. The two portfolio images come from Dinesh’s prior Dinesh Labs site; other projects use labeled illustrative artwork. Add only approved project links and screenshots. Omitted links are not shown.

The Space sound control enables synthesized, non-verbal sound effects. No audio plays without an explicit click. The Contact form opens the visitor's email app with a draft; it does not submit to a server.

### Exhibits
The existing MacBook shell runs nine scenes. Projects opens with a quiet title scene; scrolling further (or choosing Reveal projects) moves the camera to the glass card gallery. On narrow screens the gallery is swipeable. Project details and the résumé are keyboard-accessible dialogs, and the latter uses a local copy of the existing résumé PDF. Project previews are generated concept art, not screenshots. The curated project data and public GitHub links are in `app/content.ts`; the static site does not need GitHub credentials or make API calls on visitors' devices.

### Responsive and input behavior
Phones retain the MacBook frame with a chapter picker, a miniature stack preview, and a swipeable gallery with a legible full-size card. The portrait supports mouse, pen, and touch: tap or drag one finger sideways to disturb the cutout, and swipe vertically to continue through the portfolio. About uses a separate, transparent crop of the same cutout. The background renders only while it has motion to show. Reduced-motion mode skips navigation tweens and the portrait particles.

### Experience workfolio
The Experience chapter is directly before Projects. Native scrolling scrubs the 3D file turns; the arrows and file picker let visitors jump to a specific entry. Update experience details in `app/content.ts`. Dates are intentionally omitted when they're unconfirmed; the file artwork is inline SVG.

### Skills and editing timeline
The Skills scene combines development and video editing tools in one tactile board. Hover or tap a chip to scatter the stack, nudge the pile with the cursor, and use Reset to line it up. Services and Process include an illustrated editing timeline with playback and a keyboard-accessible scrub bar.

### Bookend behavior
The screen is framed to the portfolio window near the camera handoff. Closing shows an achievement. A fresh forward scroll gesture after the achievement returns to the matching closed opening pose and starts the next cycle. Reduced-motion settings skip the animated dolly and confetti.

### Project folder
Scroll through Projects or choose Reveal projects. The folder glides to center, turns, and releases the actual tabbed project files in sequence. The cards keep the pocket's footprint throughout the move. On narrow screens, the released deck can be browsed with a swipe or the arrow controls. Reverse scrolling packs the files back into the folder.
