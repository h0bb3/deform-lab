# How a kilometre of ship comes apart

Short version: a very large hull does not pop into boxes. The metal starts to ring almost at once, but the parts have so much mass that they can only bend, stretch and rip for several seconds. What the eye reads as *huge* is that delay, plus bent plates that still hang on.

Sources marked ° were read through a summary, not word for word. Lines marked **Ours** are our own arithmetic or judgement.

## What really happens

**No blast wave outside.** A shock needs air to travel in. NASA's text on nuclear weapons in space says that without an atmosphere "blast disappears completely" ([NASA History, archived](https://web.archive.org/web/20110104084843/http://history.nasa.gov/conghand/nuclear.htm)). A shock can still run through gas inside the rooms and through the metal itself. So the damage comes from inside: air, fuel vapour or reactor plasma that fills the rooms and pushes on the walls. Outside, the gas thins out fast. How long a leak lasts depends on the hole and on how much there is behind it.

**The sound of the hit is fast, the damage is slow.** Sound in steel goes about 5,000 to 5,900 m/s ([table](https://www.engineeringtoolbox.com/sound-speed-solids-d_713.html)), so it crosses a kilometre in about 0.2 s. That is quicker than the brief assumed. These are the parts that take seconds:

| What | Speed | Over 1.2 km |
|---|---|---|
| Elastic wave in steel | ~5,000 m/s | 0.24 s |
| Plastic wave in stainless steel ([Vaughn & Hutchinson](https://groups.seas.harvard.edu/hutchinson/papers/BucklewavesEJM.pdf)) | ~550 m/s, a typical value in their model | 2 s |
| Hull parts moving away (**ours**) | 10 to 60 m/s | 20 s and more |

The times are only distance divided by speed, to show the order of things. They do not predict when a hull breaks.

**Ours:** scale is a clock. The same hull, twice as long and hit so hard that speeds are the same, does exactly the same thing in twice the time. The Length slider in the lab does this.

**Buckling comes before tearing.** Thin plates fold when they are pressed. Pressed cylinders get [diamond shaped waves](https://pmc.ncbi.nlm.nih.gov/articles/PMC6501652/). When a plate is hit fast, buckling and the plastic front travel together (Vaughn & Hutchinson, same paper). So a hull shows wrinkles on the pressed side and cracks on the stretched side.

**Cracks run, fork and leave flaps.** Tubes burst from inside show cracks that turn into helices and fork at high load, with [bulged edges](https://shepherd.caltech.edu/EDL/publications/reprints/ChaoShepherdIJF.pdf). Flaps "folded back and continued to tear at the hinge line" ([Caltech](https://shepherd.caltech.edu/EDL/publications/reprints/galcit_fm2006-010.pdf)). In that test the flaps were cut beforehand. **Ours:** we take the picture anyway, and let holes be ringed by petals instead of a clean cut.

**Long hulls break like beams.** The container ship MOL Comfort first buckled in the bottom plates, then the whole [hull girder broke](https://gcaptain.com/mol-comfort-investigation-report-released/). It folded first and parted later.

**Collisions eat energy.** In ship collisions the energy is spent on crushed steel. Minorsky's rule ties it to the volume destroyed (the rule is [debated](https://www.jstage.jst.go.jp/article/jjasnaoe1968/1999/186/1999_186_311/_article/-char/en)). **Ours:** we let very little be left for a bounce. No source gives a fixed share.

**Real cases in space.** Apollo 13 lost [one whole panel, with wreckage hanging out](https://www.nasa.gov/missions/apollo/apollo-13-mission-details/). When Progress hit Mir it holed a solar panel, buckled a radiator, breached a module and [set the station spinning](https://www.nasa.gov/history/SP-4225/multimedia/progress-collision.htm). Neither fell to pieces. Nothing slows a spin in vacuum, or only very slowly: the dead satellite Envisat turned once in [about 135 s](https://ilrs.gsfc.nasa.gov/lw18/docs/papers/Session4/13-02-15-Kirchner.pdf).

## How films and games do it

- **Rogue One.** The Star Destroyers' collision was [animated by hand, with the destruction simulated as a later step](https://www.artofvfx.com/rogue-one-a-star-wars-story-hal-hickel-animation-supervisor-industrial-light-magic/). The makers kept the inner structure visible and avoided [hiding the action in a fireball](https://www.fxguide.com/fxfeatured/part-1-rogue-one-shows-its-force/)°.
- **Gravity.** The team found that debris that never slows or falls is [hard to sell](https://www.fxguide.com/fxfeatured/gravity/), because we are used to seeing the opposite.
- **The Expanse.** The Canterbury explosion was made in Houdini with ["correct physics"](https://digital.copcomm.com/i/663382/25) as the aim. We found nothing reliable on how its other ships break.
- **Model work.** A rule for miniatures is to film at [24 × √(full size / model size)](https://cinematography.net/edited-pages/MiniatureFormula.htm)° frames a second, so that falling things look right. Slow means big. Our Cinematic pace borrows the feeling, not the formula.
- **Children of a Dead Earth.** The author writes about [spall and spaced armour](https://childrenofadeadearth.wordpress.com/2016/08/04/raw-steel/). We found nothing from him on what a breaking ship looks like.
- **BeamNG.** Vehicles are nodes and beams, where every beam has a [limit for bending and one for breaking](https://documentation.beamng.com/modding/vehicle/sections/beams/). The closest relative of Live plates.
- **Space Engineers.** Each block has a few small bones that are pushed in, with [a depth that grows with impact speed](https://github.com/KeenSoftwareHouse/SpaceEngineers/blob/master/Sources/Sandbox.Game/Game/Entities/Cube/MyGridPhysics.cs). Past a limit the block is removed. Cheap, and good for dents.
- **Teardown.** Things break into small cubes, but there is [no structural strength](https://pcgamer.com/teardown-review): a house can stand on one splinter.

## Techniques that can run live

| Technique | Good at | Weak at | For a big hull |
|---|---|---|---|
| Rigid pieces | Almost free | Boxes | Baseline (Armada's Dec 2026 formula) |
| Pieces that bend in the shader | Almost free, reads as metal | Does not react to where it was hit | **Best value.** Bent sections here |
| [Shape matching](https://matthias-research.github.io/pages/publications/MeshlessDeformations_SIG05.pdf) | Stable, simple, soft shapes | No real stress, so no true tear lines | Possible for a dozen pieces |
| Springs or beams that yield and break | Folds, dents, hanging strips | Needs many small steps | Live plates here |
| [XPBD](https://matthias-research.github.io/pages/publications/XPBD.pdf) with [small steps](https://diglib.eg.org/handle/10.1145/3309486-3340247) | A way to solve such bars. Stiffness is meant to be the same whatever the step | Too few passes leave it softer than asked, and it damps motion | How Live plates is solved |
| Finite elements ([Parker & O'Brien](http://graphics.berkeley.edu/papers/Parker-RTD-2009-08/Parker-RTD-2009-08.pdf), used in The Force Unleashed) | True stress, good cracks | Heavy, wants solid blocks | Too much for thin plates in a browser |
| [Cutting along ready-made shapes](https://history.siggraph.org/learning/real-time-dynamic-fracture-with-volumetric-approximate-convex-decompositions-by-muller-fischer-chentanez-and-kim/) | Concrete, stone | Metal does not break like that | Wrong look |
| Particles on the GPU ([MLS-MPM in WebGPU](https://tympanus.net/codrops/2025/02/26/webgpu-fluid-simulations-high-performance-real-time-rendering/), ~100,000) | Goo, snow, melting | Thin plates turn to dough | Fun, wrong material |
| [Baked motion in textures](https://www.sidefx.com/docs/houdini/nodes/out/labs--vertex_animation_textures-3.0.html)° | Film quality at playback cost | Same every time, memory | Baked here, with bones instead of vertices |

## How the lab works

- The hull is 4,956 plates on high (1,644 on phones): skin, decks, a centre wall and bulkheads. Every seam between two plates may tear.
- Every plate edge and diagonal is a bar. It springs, then stretches for good and gets harder, then thins out and rips. When a bar rips, the node splits in two across the pull. Mass and momentum are kept, and the tests check it.
- The gas is one pressure for each section between bulkheads. A front travels at 1,150 m/s and nothing beyond it feels the gas. It leaks out through real holes, and it stops pushing when the section is empty.
- Folds smaller than a plate come from the shader, driven by the strain in the plate.

**What is not right.** The steel carries sound at 2,400 m/s, not 5,000, because a ship is mostly dead weight hung on its frame, and because it halves the work. The energies were picked for the picture. Gas has no flow inside a room. Hulls touch through points, so plates can slip through each other a little. In Broken back the halves can touch only after 2.5 s, and in the blast and the twist loose parts never touch. Fire in vacuum is mostly for the eye. Cinematic slows the clock along a hand-made curve. Real time does not, but a slow machine falls behind the clock instead of skipping. The length rule above holds only for the same speeds and loads that grow with the hull.
