# Wish Room: To-do list until launch (Dec 31, 2026)

Tick a box `[x]` when a step is done and you've checked it.
**Me** = Claude does it. **You** = only you can do it (your accounts, your phone).

---

## How we work on every step
1. I make a **new branch** for the step (for example `step/i18n`), so `main` always stays working.
2. I make the change, then run `npm run build` plus a headless Chrome test that walks the whole flow.
3. I compare it with `prototype/index.html`, so nothing changes by accident.
4. I push the branch, and Vercel gives a **preview link**.
5. **You** open the link on your phone and say OK or what's wrong.
6. Only after your OK does the branch go into `main`, which updates the live site.

---

## ✅ Done
- [x] Requirements interview and plan
- [x] Vite + TypeScript project, three.js pinned to 0.128.0
- [x] Original kept in `prototype/index.html`
- [x] Name + automatic year (`src/config.ts`)
- [x] First commit pushed to GitHub

## 1. Put it online (Dec 18)
- [x] **You:** create a Vercel account, Add New Project, choose `goalboard`, Deploy
- [x] **You:** send me the link: https://goalboard-murex.vercel.app/
- [x] **Me:** check the live site works the same as locally

## 2. Clean folder structure: split `legacy.js` (Dec 19–21)
- [x] **Me:** texts go to `src/i18n/ar.ts` + `en.ts`
- [x] **Me:** sounds go to `src/audio.ts`
- [x] **Me:** user data + saving go to `src/state.ts`
- [x] **Me:** board (themes, items, image drawing) goes to `src/board/`
- [x] **Me:** screens go to `src/ui/` (overlays, farewell, word, editor, letter, midnight)
- [x] **Me:** 3D room goes to `src/scene/` (`build.ts` builds the room, `stage.ts` handles camera, lights, controls, loop)
- [x] **Me:** delete `legacy.js` and the global `THREE` shim
- [ ] **Me (later, optional):** split `scene/build.ts` (269 lines) into desk / tree / decor files
- [x] **You:** check the preview and merge (PR #1)

## 3. Mobile speed (Dec 22–23)
- [x] **Me:** auto quality levels (high / mid / low) by phone power and FPS (`src/scene/quality.ts`; try `?q=low|mid|high`)
- [x] **Me:** shadows computed once instead of every frame (no visual change)
- [x] **Me:** stop drawing the room while a screen covers it (smoother editor, less battery)
- [x] **Me:** photos stored in IndexedDB instead of localStorage (`src/photos.ts`; old saves are moved over)
- [x] **Me:** faster first load: font preconnect, three.js in its own cached file
- [x] **Me:** resolution steps down gradually (2 → 1.75 → 1.5 …) until motion is smooth, instead of jumping to low; remembered per device
- [x] **Me:** tree lights + ornaments merged: 196 draw calls → 5
- [x] **Me:** no blur / grain blending over the moving room on phones
- [x] **Me:** `?debug` shows quality, resolution, FPS and draw calls in a corner
- [x] **Me:** end-to-end test kept in the project: `npm run test:flow`
- [x] **You:** open the preview with `?debug` on your phone and send me the numbers: low, res×1, 13 fps (smooth enough, but blurry)
- [x] **Me:** sharp when still: on phones that can't keep up, draw at low resolution only while moving, then one frame at ×2 when it stops
- [x] **Me:** light fade-in uses real time (slow phones were fading in at half speed)
- [x] **You:** check sharpness on your phone again: good
- [x] **Me:** zoom in the room: pinch (phone), mouse wheel / +- keys (computer). Lens zoom toward the point under the fingers, up to ×4; labels hide; opening anything resets it
- [x] **You:** try zooming on your phone (desk, board, wall): merged

## 3b. Whole cork panel + photo (branch `step/whole-panel`)
- [x] **Me:** editor switch «البورد / كل اللوحة»: in the whole-panel view you can pin things on the cork around the board and drag them between board and cork
- [x] **Me:** the 12 ready-made examples are now normal items: move / remove each one, or «شيل الأمثلة الجاهزة» / «رجّع» all of them
- [x] **Me:** examples drawn into one cork layer instead of ~40 separate 3D objects (fewer draw calls)
- [x] **Me:** «صوّر» button in the editor: photo of the whole panel (2048px) or the board only, without the desk lamp in front
- [x] **Me:** crop screen: as it is / story 9:16 / post 4:5 / square, drag + pinch to frame; Share (phone share sheet) or Save image
- [x] **Me:** «قص وشارك» on the midnight screen too
- [x] **Me:** fixed: after many items, items could cover the «شيل» bar
- [x] **Me:** fixed: items on the cork were 1.7× too big; they stay inside the cork; editor starts below the back chip
- [x] **Me:** resize: round handle on the corner of the selected item, drag out = bigger, in = smaller (×0.5 to ×2.2), same size in the room and the photo
- [ ] **You:** try it on your phone (preview link), then merge

## 3c. Clock + word card (branch `step/clock-word`)
- [x] **Me:** the clock shows the real date and time (clock screen, wall clock in the room, intro line); no fake midnight countdown
- [x] **Me:** clock screen: a random year-end phrase (10 in Arabic, 10 in English) + "your word", written on the board photo with the site name
- [x] **Me:** the word card is a normal piece: move, resize, tilt, remove; choosing a word again brings it back
- [x] **Me:** «عدّل» on the selection bar: word → word screen, wish → edit its text, quote → pick another
- [ ] **You:** try it, then merge

## 3d. Name, lights, music (branch `step/light-pull`)
- [x] **Me:** name: **Hang It · غرفة الأمنيات** (page title, photo footer, privacy page, delete page)
- [x] **Me:** removed «نموذج أولي» and the design-tool meta tag; real page description
- [x] **Me:** lights come on one after another: lamp → room → string bulbs one by one → tree
- [x] **Me:** soft original bell melody with a light sleigh-bell jingle instead of the room hiss + clock tick; button now says «موسيقى»
- [ ] **You:** Vercel: rename the project to `hangit` (free hangit.vercel.app) and/or buy hangit.life / hangit.day
- [ ] **You:** listen to the music on your phone, then merge

## 3e-0. A nicer, more real tree (same branch `step/xmas-intro`)
- [x] ~~**Me — 1, branches:**~~ tried fir-branch "cards"; you preferred the original tiers, so the tree shape stays. Was: fir-branch "cards" (painted on a canvas, transparent around the needles) in whorls around the trunk, drooping at the bottom, instead of 7 smooth cones; one instanced mesh (1 draw call); a darker inner cone fills the gaps
- [x] **Me — 2, lights:** softer fairy lights spread over the tiers, own brightness each; the «ضوّي الشجرة» moment: camera turns to the tree, lights come on in a wave, star flares. Planned: ~150 bulbs on a loose, uneven wire, some tucked inside the branches; small warm colour + size differences; nearby branches get warmer; soft bloom on strong phones only
- [x] **Me — 3, ornaments:** caps + hooks, mixed sizes and finishes (glossy glass / matte / glitter gold), a few teardrops and candy canes, hung on branch tips without overlapping; a loose bead garland
- [ ] **Me — 4 (if time):** basket or wooden crate for the trunk, a nicer star
- [ ] **You:** check each one on your phone with `?debug` (FPS must not drop)

## 3e. Christmas intro + «ابعت معايدة» (branch `step/xmas-intro`)
Before the room lights up: the tree lights up first, then Santa's sleigh flies across with bells and a greeting, then «ضوّي الغرفة».
- [x] **You:** decided the bells: (a) ring once on the «ضوّي الشجرة» tap even when room sounds are off (my pick), or (b) only when «أصوات الغرفة» is on
- [x] **Me — step 1, tree first:** the button says «ضوّي الشجرة»; the tap lights only the tree lights + star (`lightTree()` in `stage.ts`), the room stays dark; the button becomes «ضوّي الغرفة», which calls `lightUp()` as today
- [x] **Me — step 2, greeting:** «ميلاد مجيد» in Ruqaa, with a line that changes by date (days left before the 24th / «كل سنة وإنت بخير» on the 24th–25th / «سنة جاية أحلى» after); Arabic + English
- [x] **Me — step 3, Santa:** a gold glowing SVG sleigh + reindeer flying left → right across the top with a trail of stars (~4.5 s); with "reduce motion" on, no flight, only the greeting fades in
- [x] **Me — step 4, bells:** synthesized sleigh bells in `audio.ts` (no sound files), played during the flight
- [ ] **You:** check steps 1–4 on your phone (preview link)
- [x] **Me — copy pass (with you):** intro says what the room is for («ودّع ٢٠٢٦ بطريقة بتليق فيك»), the fixed 11:42 pm clock is gone, footer «عملها مبرمج بيحتفل بالعيد ع طريقتو 🎄», greeting leads into the room, numbered stops ١–٤ and each stop points to the next, board editor says how to finish, the letter text only promises delivery when an email is given, last screen explains the wallpaper and «امسح وابدأ من جديد»
- [x] **Me — step 5, send a greeting:** put the «ابعت معايدة 🎄» button on the last screen (stop 4) too «ابعت معايدة 🎄» chip in the room → small sheet with «اسمك» → link `?from=name` via the phone share sheet, or copy the link if the phone can't share
- [x] **Me — step 6, receive a greeting:** a link with `?from=` shows «ميلاد بعتلك هالغرفة 🎁» on the intro and «معايدة من ميلاد» under the greeting; the name is cleaned (24 chars max, no control / direction characters, shown as plain text only)
- [x] **Me — step 7, link preview:** og:title + og:description, so WhatsApp shows a nice preview card (the image comes in step 8 of the plan)
- [x] **Me:** update `npm run test:flow` (two taps now) + a test for the `?from=` link
- [ ] **You:** send yourself a greeting on WhatsApp, open it on your phone, then merge

## Ideas for later (from you)
- [ ] **Me (next):** remove the freeze on first load: draw the room's textures once as image files instead of on the phone
- [ ] **Me (next):** merge the remaining small static objects (~270 → fewer than 100 draw calls)
- [ ] **Me (later):** self-host and subset the fonts (7 font families load from Google today)
- [ ] **You:** test on a cheap Android phone and on an iPhone

## 4. Letter by email (Dec 24–25)
- [ ] **You (before launch):** Vercel → goalboard → Storage → Create Database → **Neon** (free). It adds `DATABASE_URL` by itself
- [ ] **You (any time in 2027):** **Resend** account + your own domain (Resend only sends to other people from a verified domain)
- [ ] **You:** paste the keys into Vercel, under Settings → Environment Variables (never in chat or code):
      `DATABASE_URL`, `RESEND_API_KEY`, `CRON_SECRET`, `MAIL_FROM`
- [x] **Me:** database table for letters (`db/schema.sql`; the API also creates it by itself)
- [x] **Me:** `api/letter.ts`: save a letter (email check, 5000 chars max, hidden bot field, 5 per hour per visitor, re-sealing replaces the old one)
- [ ] **Me:** `api/cron/send-letters.ts`: every day, send the letters written one year ago (can be finished after launch: the first ones are due in Dec 2027)
- [x] **Me:** `api/letter-delete.ts`: link to delete your letter (shown under the letter after sealing)
- [x] **Me:** optional email field on the letter screen; if saving fails the letter is not sealed and the text stays
- [x] **Me:** letter text says "back to you in a year" (no month)
- [x] **Me:** privacy page (`public/privacy.html`, Arabic + English)
- [ ] **You + Me:** send a test letter to your own email and check it arrives

## 5. Sharing + analytics (Dec 26)
- [x] **Me:** "Share" button (phone share sheet goes to Instagram / WhatsApp), done in 3b
- [x] **Me:** "Download" button: Save image is always there, done in 3b
- [ ] **Me:** cookie-free analytics: visits and each finished step
- [ ] **You:** turn on Web Analytics in the Vercel dashboard

## 6. Desktop (Dec 27)
- [ ] **Me:** board editor with a side panel on wide screens
- [ ] **Me:** keyboard: arrows move, `R` tilts, `F` brings to front, `Delete` removes
- [ ] **Me:** wider view of the room on landscape screens

## 7. Testing + fixes (Dec 28–29)
- [ ] **You:** full test on your phone + a friend's phone, in Arabic and English
- [ ] **Me:** fix everything found. Already known (also in the original):
  - [ ] the "Back to room" button covers the "12:00" clock on the midnight screen
  - [x] in the board editor, the selection-bar buttons (tilt / to front / remove) never worked: fixed in step 3
- [ ] **Me:** accessibility check (Lighthouse 90+)

## 8. Launch (Dec 30–31)
- [x] **Me:** preview image for links (`public/og.jpg`, made from the real scene by `tests/og-image.mjs`; if you buy a domain, change the 2 links in `index.html` (og:url, og:image))
- [x] **You:** free address `https://xmasvibes.vercel.app` added in Vercel (old `goalboard-murex.vercel.app` still works); og:url + og:image now point to it
- [ ] **Me:** final check of the live site, then freeze (no more changes)
- [ ] 🎆 **Live on Dec 31**

---

**If we run late, cut in this order:** desktop keyboard first, then the desktop side panel.
**Never cut:** the letter's reliability, because we promise it will arrive.

## After launch (2027)
React + React Three Fiber, newer three.js, designed 3D models (GLB), optional accounts,
letter encryption + confirmation email, small site name on the wallpaper.
