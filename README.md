# Deform Lab

How does a kilometre of ship come apart? Not like a box of bricks. This page lets a large hull bulge, buckle, twist and tear in real time, next to the simple way.

**[Open the lab](https://h0bb3.github.io/deform-lab/)** (WebGL 2, desktop or phone)

Try a reactor blast, a broken back, a runaway drive, a slow collision, a [gravity well](https://h0bb3.github.io/deform-lab/?scene=well) or a [broadside salvo](https://h0bb3.github.io/deform-lab/?scene=salvo). Four techniques play each scene.

| | |
|---|---|
| **Rigid sections** | A dozen stiff pieces. The reference |
| **Bent sections** | Pieces bent before they part and released in turn. Almost free |
| **Baked** | The full solve, done once and played back |
| **Live plates** | Up to 4,956 plates that stretch, buckle and tear, solved as you watch |

Drag to turn, scroll or pinch to come closer. Click or tap a plate to inspect its live strain, tear limit, heat, status and distance from impact (`Esc` closes). *Inspect peak* under *Damage over time* finds the most strained plate, or the first to tear, and steps through the top five. Double click the hull to hit it somewhere else. Space pauses, R replays, T jumps to the first tear, H hides the controls.

In **Gravity well**, a short pull twists the plating around a black hole. [Pause during the pull](https://h0bb3.github.io/deform-lab/?scene=well&t=1.2) or [look inside the cavity](https://h0bb3.github.io/deform-lab/?scene=well&cut=side-30&plates=1&t=2.6). Move the well by double-clicking or double-tapping the hull. Energy changes the pull and the size of the bite. This is a fictional load on the ship. Live and Baked solve the tears, while Rigid and Bent use pre-cut sections.

In **Broadside salvo**, three rounds hit the flank from bow to stern at 0, 1.8 and 3.6 seconds. Each breaks through the plating and bursts inside. [See the hull after the third](https://h0bb3.github.io/deform-lab/?scene=salvo&t=5) or [compare Live with Bent](https://h0bb3.github.io/deform-lab/?scene=salvo&tech=live&with=bent&t=5). *Damage over time* climbs one step for each round. The times are for a 1,200 m hull and stretch with its length. The strike points are fixed.

Press **O** or tick *Turntable* in *View* to circle the hull, even while paused. A full turn takes 30 seconds. Drag, zoom or choose a camera angle to stop. [Try a paused cutaway](https://h0bb3.github.io/deform-lab/?cut=side&orbit=1&t=1.5). With reduced motion enabled, press **O** to start the turn yourself.

Tick *Compare with* to see two techniques side by side or across a swipeable *Curtain*. Use *Swap* to exchange sides at the same moment. The curtain stays put and the camera follows the new left-hand technique. Read or scrub the live *Damage over time* curves (tears, strain and spread) in the panel.

Open **By bay** under *Damage over time* to follow the damage from bow to stern. Each bar counts intact, yielded, torn and swallowed plates. A single tear can open seams on several plates. Select a bay to inspect the first visible plate to tear, or the most strained plate if none has torn. Select a time to pause on that bay’s first tear. [Try the three hits in Broadside salvo](https://h0bb3.github.io/deform-lab/?scene=salvo&tech=live&with=bent&t=5).

Pick a plate on either hull or use *Inspect peak* to follow the same plate in both techniques. The inspector shows B minus A. Strain and heat differences are in percentage points (pp). *Move* measures how far the plate centre has moved from its starting position. *A only* or *B only* means a seam has torn in just that simulation. Opening a pre-cut section does not count as a tear.

- [RESEARCH.md](RESEARCH.md): what really happens, how films and games fake it, and sources
- [IDEAS-FOR-ARMADA.md](IDEAS-FOR-ARMADA.md): what could move into a game with a fleet on screen, and what it costs

## Build

```
npm install
npm run build
npm test
```

The page is built into `docs/`. Links carry the current setup and, when paused or copied with *Copy link*, the chosen moment. For example, `?scene=collision&tech=live&with=bent&t=2.5` opens a paused comparison. Links also include `wipe`, `size`, `strength`, `ductility`, `energy`, `speed`, `pace`, `stress`, `plates`, `cut`, `loop`, `orbit`, `detail` and `at` when changed. With *Detail* left on *Auto*, each device picks its own plate count, so a link opened on a phone and on a desktop can tear slightly differently. Pick a fixed *Detail* level to match them.

MIT. Uses [three.js](https://threejs.org).
