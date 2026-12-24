# What Armada could borrow

Nothing here has been built in Armada. Costs come from the lab, on a laptop with Intel Arc graphics, 1440 × 810, 4,956 plates, median milliseconds per frame for **one** hull, in one clean run:

| | Solve (CPU) | Bones (CPU) | GPU, whole picture |
|---|---|---|---|
| Rigid sections | 0.1 | 1.4 | 7 |
| Bent sections | 1.8 | 1.4 | 8 |
| Baked | 0.1 | 2.3 | 7 |
| Live plates | 5.8 | 2.4 | 7 |

The GPU figure covers sky, shadow, hull, gas and glare, and varies a lot between runs. Bones are only needed because the lab draws all four techniques the same way. Armada moves whole pieces in the vertex shader and needs none for ideas 1 to 5.

**Why it looks like boxes today.** By Armada's own formula, a 1,200 m hull has thrown its pieces about 240 m within a tenth of a second. Metal that heavy cannot do that. The fix is mostly *time*, not geometry.

## Take these first

They are pure functions of time since the hit, so replays still work, and they need no solver. The effort is a guess.

1. **Let go one after the other.** Give every piece a release time from its distance to the hit: `distance / 1100 m/s` plus a little chance. Until then it stays put. *Cost: one number per piece. Effort: hours.*
2. **Start slowly.** Swap the instant kick for `age − 0.9·(1 − e^(−age/0.9))`. The piece leans, then drifts. Scale the 0.9 s with the ship's length, so small ships still snap. *Cost: none. Effort: hours. This and number 1 make the biggest difference.*
3. **Bend each piece.** Before the piece's own movement, curve it along its length, twist it a few degrees and flare the edge nearest the cut. *Cost: 2 more texels per piece and some twenty operations per vertex. Effort: a day or two, with shadows and hit tests to keep in step.*
4. **Swell before the split.** Push the skin out along its normal around the hit for the first half second, most between the frames. *Cost: a few operations per vertex. Effort: half a day.*
5. **Pivot, do not fly.** When a hull breaks its back the parts should turn about the break and stay close. Pick speed and spin per section instead of straight out from the hit, and let the spin go on. *Cost: none. Effort: half a day.*

Together they are what **Bent sections** shows. Compare it with Rigid sections in the lab.

## Worth a test

6. **Baked deaths for the big ones.** Solve three or four wrecks per large hull offline and play them back. Raw keys for 15 s take 7.8 MB for 4,956 plates or 2.0 MB for 1,644, before packing. *Cost: about 2 ms CPU per dying ship as written, less if the GPU blends the keys. Effort: about a week, since Armada's hulls must first be tied to a plate lattice.*
7. **Strips that hang on.** Add a few bent ribbons across each cut, tied at one end. The eye reads "torn" from them more than from anything else. *Cost: a few hundred triangles per cut. Effort: a day.*
8. **Edges that cool.** Let the glow on a cut fade over about 3 s, and only where there was fire. *Cost: none. Effort: an hour.*

## Leave in the lab

9. **Live plates in battle.** 6 to 8 ms of processor for one hull eats half a frame. One hero ship in a cutscene is possible, in a worker. A fleet is not.
10. **Real hull against hull contact.** It is the most expensive part and players would rarely be close enough to see it. Use idea 5, with bent sections and no bounce.
