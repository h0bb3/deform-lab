# Deform Lab: notes for agents

A visual testbed, kept apart from Armada on purpose. **Never change the Armada repo or site from here.** `README.md` says what it is, `RESEARCH.md` why it works as it does.

## Decisions
- The user judges the look. Show pictures before grades or measurements.
- Everything is solved for a 1,200 m hull. Other lengths only stretch time (and texture detail), because speeds and strains stay the same.
- Effective sound speed is 2,400 m/s and the step 1/240 s. With 5,000 m/s nothing tore below 4e13 J and it cost twice as much.
- A plate already free on two sides rarely splits again (`loose` in `src/sim.js`). Without it every wreck ends as confetti.
- Changing the comparison (*Compare with* or its list) keeps the moment, and pause or play. Replay, a new scene, technique or load starts over.
- Sharing uses URL query parameters (`scene`, `tech`, `with`, `size`, `strength`, `ductility`, `energy`, `speed`, `pace`, `stress`, `detail`, `at`, `t`). Opening a link with `t` starts paused and solves all views to `goal` with `kept = true` (`slowed/60` steps) so both techniques land on the same moment with playback-matched effects.
- The page has no network calls and no trackers.

## Facts that are easy to miss
- Every node is a bone with an affine map. Vertices blend the four corners of their own plate, so a triangle never spans a tear.
- Both sides of a tear use the same `jag()` on the rest position, so the torn lines fit. Change one side and gaps appear.
- The inside of a bay is drawn only when that bay or a neighbour has an open seam. Views share the geometry, so `Model.show` sets the groups just before drawing.
- The camera frames the whole hull by itself (`View.frame`) and follows the wreck. Set `lab.orbit.raw=true` in a script to place it by hand.
- Effects are births with a start time, so the clock can run backwards. Never step them.
- `retake` keeps the views already on screen and solves only the new one up to `goal` (`kept`). Until it arrives the two views have different times, so `uTime` is set per view.
- The new view must catch up in steps like those of playback (`slowed`). Puffs live in a ring that overwrites the oldest: coarser steps give fewer births, and fireballs that should be gone stay.
- `Sim.advance` refreshes contact pairs every 4 ticks regardless of call size, so the wreck and its first tear stay identical across frame rates, drags and shared links.
- `LiveRun` records bay pressures (`gas.p`) on its tape and exposes the pressure at the displayed time as `run.p`. `View.spawn` must read `run.p`, never `run.gas.p` (which in `Baked` holds the zeroed post-bake pressure).
- `#note` has `pointer-events: none` and moves into the visible hull area (`--note-y` from `layout()`, or left of the drawer on short landscape screens) when the mobile Controls sheet is open.
- Mobile Controls drawer (`#panel` under `small`: `max-width: 820px` or `max-height: 480px`) has a sticky `#panelBar` header with a `Close` button (`#closePanel`, hidden on desktop) and highlights `#more[aria-expanded=true]` in the footer. `closePanel(returnFocus)` clears `body.open`, sets `aria-expanded="false"`, calls `layout()` (which calls `wake()`), and returns focus to `#more` when closed via `#closePanel`, `#more`, or `Escape` (even when focus is on a control inside `#panel`, while `Escape` is a no-op on desktop or in `body.plain`). Leaving `small` clears `body.open` automatically.
- `history.replaceState` keeps the address bar in sync on state changes (throttled for slider drags, skipped in `test` mode and `measure()`), omitting `t` while playing and including `t` (from `goal ?? state.t`) when paused. *Copy link* (`#share`) always copies `linkFor(true)` and shows its confirmation on the button itself so it never collides with `#note`.
- Rigid sections copies Armada's formula from December 2026, read by hand. It does not follow later changes there, so the Technique picker describes Rigid and Bent directly rather than referencing "Armada today".
- Corner bulkhead/cap quads on `spine` (`corner: 1.3`) have zero-length diagonals (`L0 < 1e-6`). `Sim.solve` skips bars with `L0 < 1e-6` so `spine` stays intact at rest and `collision` does not tear before `firstHit`.
- *First tear* (`#firstTear` + `#tearMark`, shortcut `T`, `aria-current="time"` when paused on it) uses the first `type: 'tear'` event from `LiveRun` (or a finished `BakedRun`), ceiling-rounded to 1 ms (`Math.ceil((t + 1e-6) * 1000) / 1000`) so copied `t=` links land on the exact 240 Hz tick where the tear occurs. Revealing `#firstTear` is deferred while the user is dragging `#time` so the track never shrinks under the pointer. `LiveRun.play` counts tears from `sim.events` up to `t` (`tearsAt`).
- Time stepping (`#step` around `#clock` with `#stepBack`/`#stepFwd`, and `ArrowLeft`/`ArrowRight`) moves model time by `0.1 s` (`0.02 s` with `Shift`), pauses playback if running, clamps to `[pace[0][0], end]`, marks boundary buttons `aria-disabled="true"` (keeping focus so repeated `Space` never falls through to `toggle()`/`restart()`), and syncs `?t=`. Arrow stepping works when `#time` or a regular button (`#firstTear`, `#play`, `#stepBack`, `#stepFwd`) has focus, while deferring to other `input,select,textarea`, contentEditable elements, and `[role="radiogroup"]`. `#clock` adapts to 2 decimals (`clockDigits`) on fine/sub-0.1 s steps or 2-decimal `?t=` links, and 3 decimals when a scaled step is `< 0.01 s`, resetting to 1 decimal on play, scrub, first-tear jump, or restart. The portrait mobile footer uses a zero-height `footer::after` (`order: -1; flex: 0 0 100%`) so Row 1 (timeline, first tear, step, fps) and Row 2 (play, replay, link, pace, controls) stay separated.
- *Reset hull* (`#resetHull` in the Hull section) resets `size`, `strength`, `ductility`, `energy` to `50` and copies `homeSource[state.scene]` back to `scenarios[state.scene].source`, clears any pending debounced slider restart (`pending`), calls `restart()` and `pushUrl(true)` so hull URL params (`size`, `strength`, `ductility`, `energy`, `at`) clear immediately while non-hull settings stay intact. Its inactive state uses `aria-disabled="true"` (computed with `sourceMoved()`, the same `> 0.05` tolerance as `linkFor`) rather than `disabled`, keeping keyboard focus on the button so a second `Space` never falls through to `toggle()`, and dims only `#resetHull[aria-disabled=true]` so `#measure:disabled` stays legible during measurement.
- On-demand rendering (`wake()`/`stopLoop()`/`active()` in `src/main.js`): the `requestAnimationFrame` loop stops (resetting `last`, `frames`, `since` and setting `#fps` to `–` so resuming neither jumps `dt` nor leaves stale/skewed `#fps`) whenever `document.hidden`, `stage.lost`, or paused with `goal === null`, baking finished, `shake` settled (`< 5e-3` snapped to `0`, and cleared when paused outside cinematic or under `prefers-reduced-motion`), and `exposure` settled (`< 1e-3` snapped to `exposureTarget`), skipping `skin.pose()`, `model.upload()`, and `stage.render()` at rest. `inFrame` guards `wake()` during `frame()` (and `raf ||= requestAnimationFrame(frame)` at exit) so in-frame `layout()`/`wake()` calls (such as `meter()` auto-downscaling during `Baked` playback) can never spawn duplicate rAF loops. Any state, layout, camera, or visibility change calls `wake()` (via `sync()`, `layout()`, `controls()`, `pointermove`, `wheel`, `visibilitychange`, and `reducedMotion` change), while `if (kept)` also zeroes `shake` after catch-up ticks so `?t=` links never shake after a blast. `lab.draw` and `lab.seek` still render unconditionally (`sync(false)` avoids a redundant frame at clip end), and `tools/ui.py idle` covers idle 0-render, wake, and single-rAF baked playback behavior.
- GPU times on a laptop swing with clock speed and other load. Measure one run at a time and repeat.

## Checks
- `npm test`: whole at rest, mass, momentum, same result twice, playback, no hull through itself.
- `python3 -m http.server 8788 -d docs`, then `uv run --with playwright python tools/…`: `ui.py` walks the controls on phone and desktop, changes the comparison in a paused moment, and checks shared links (its parts `walk desk long phone side again share` can run side by side), `live.py --measure` measures, `shot.py` takes stills, `passes.py` shows what the GPU spends time on.
- `tools/play.py` plays every scene to its end like a visitor. Always run it before publishing: a crash at 5 s once slipped past stills and short runs.
- `tools/look.sh` makes a sheet of ten standard stills. Look at it after every change to picture or solver.

## Publishing
- GitHub Pages serves `docs/` on `main`: https://h0bb3.github.io/deform-lab/
- Run `npm run build`, commit `docs/` with the source, and push. Then check that the live page loads the new revision (`lab.js?v=…`).
- The agent doing the work may publish without asking. A force push, or anything private made public, needs the user's yes.
- `CLAUDE.md` points here.
