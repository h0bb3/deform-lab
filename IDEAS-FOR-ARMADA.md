# What Armada could borrow

Nothing here has been built in Armada. The lab's processor costs are measured. **The costs and hours given for each idea are guesses** until somebody tries it there.

Median milliseconds per frame for **one** hull of 4,956 plates, on a laptop with Intel Arc graphics at 1440 × 810:

| | Solve (CPU) | Bones (CPU) |
|---|---|---|
| Rigid sections | 0.2 | 2.0 |
| Bent sections | 2.5 | 1.8 |
| Baked | 0.2 | 2.9 |
| Live plates | 6.7 | 2.9 |

This was the calmer of two runs. With other work on the machine the numbers were up to two and a half times higher. All four ran at 60 frames a second in the calm run. The whole picture took 7 to 11 ms on the graphics chip, with no clear difference between techniques. Bones are only needed because the lab draws all four the same way. Armada moves whole pieces in the vertex shader and should need none for ideas 1 to 5.

**Why it looks like boxes today.** In Armada's formula, as read in December 2026, over three quarters of a piece's first jump is done a tenth of a second after it lets go. On a 1,200 m hull a piece close to the hit has then moved 120 to 200 m. The eye reads that speed as small and light. The fix is mostly *time*, not geometry.

## Take these first

They are pure functions of time since the hit, so replays still work, and they need no solver.

1. **Let go one after the other.** Give every piece a release time from its distance to the hit: `distance / 1100 m/s` plus a little chance. Until then it stays put. *Cost: one number per piece. Effort: hours.*
2. **Start slowly.** Swap the instant kick for `age − 0.9·(1 − e^(−age/0.9))`. The piece leans, then drifts. Scale the 0.9 s with the ship's length, so small ships still snap. *Cost: none. Effort: hours. This and number 1 make the biggest difference.*
3. **Bend each piece.** Before the piece's own movement, curve it along its length, twist it a few degrees and flare the edge nearest the cut. *Cost: 2 more texels per piece and some twenty operations per vertex. Effort: a day or two, with shadows and hit tests to keep in step.*
4. **Swell before the split.** Push the skin out along its normal around the hit before the piece lets go, most between the frames. In the lab it grows for about two seconds and stays. *Cost: a few operations per vertex. Effort: half a day.*
5. **Pivot, do not fly.** When a hull breaks its back the parts should turn about the break and stay close. Pick speed and spin per section instead of straight out from the hit, and let the spin go on. *Cost: none. Effort: half a day.*

Together they are what **Bent sections** shows. Compare it with Rigid sections in the lab. The collision is the exception: there both follow a small ready-made collision run, and Bent only grips instead of bouncing.

## Worth a test

6. **Baked deaths for the big ones.** Solve three or four wrecks per large hull offline and play them back. Raw keys for 15 s take 11.4 MB for 4,956 plates or 3.3 MB for 1,644, before packing, and 2 to 5 s to solve. *Cost: about 3 ms CPU per dying ship as written, less if the GPU blends the keys. Effort: about a week, since Armada's hulls must first be tied to a plate lattice.*
7. **Strips that hang on.** Add a few bent ribbons across each cut, tied at one end. The eye reads "torn" from them more than from anything else. *Cost: a few hundred triangles per cut. Effort: a day.*
8. **Edges that cool.** Let the glow on a cut fade over about 3 s, and only where there was fire. *Cost: none. Effort: an hour.*

## Leave in the lab

9. **Live plates in battle.** About 10 ms of processor for one hull eats more than half a frame. One hero ship in a cutscene is possible, in a worker. A fleet is not.
10. **Real hull against hull contact.** It is the most expensive part and players would rarely be close enough to see it. Use idea 5, with bent sections and no bounce.
