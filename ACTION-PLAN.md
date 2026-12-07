# Action plan

How the wind tunnel simulator was built, stage by stage, and what had to be redone.

**Product goal** — an interactive 3-D wind tunnel containing commercial airliners, built
to investigate *how the principles of aerodynamics and engineering can be used to increase
the fuel efficiency of commercial airplanes while maintaining passenger capacity, comfort
and safety.*

**Standing constraints, set before any code was written.** These decided most of the
arguments later, so they are recorded first:

| # | Constraint | Consequence |
|---|---|---|
| C1 | Physical consistency over a pretty picture | Several good-looking results were thrown away for being wrong |
| C2 | Everything derives from one airflow field | Streamlines, slice, surface colour, wake and forces all read the same solved field |
| C3 | A browser cannot run full CFD — use a simplified but coherent model, documented | Honest limitations section; no claim the model cannot support |
| C4 | Test the result at the end of every stage | Seven headless verification scripts; a stage is not done until measured |
| C5 | Commit incrementally | 55 commits, each one reviewable |

---

## Master plan

| # | Stage | Dates | Objective | Status |
|---|---|---|---|---|
| 1 | Aircraft and viewer | 17 Sep | Generate 21 airliners from specifications; orbit them in 3-D | Done |
| 2 | Tunnel and speed control | 17–18 Sep | Working section, fans, airspeed slider, ISA atmosphere | Done |
| 3 | Flow solver | 18 Sep | Incompressible Navier–Stokes on a GPU grid | Done |
| 4 | Volumetric streamlines | 18 Sep | Hundreds of thousands of tracers advected through the field | Done |
| 5 | Surface pressure | 4 Oct | C_p on the skin, from a panel method rather than the grid | Done |
| 6 | Turbulence and wake | 11 Oct | Vorticity confinement, shed wake, tip vortices, one clock | Done |
| 8 | Fuel-efficiency analytics | 25–26 Oct | Trimmed cruise drag, fuel per seat, the chart | Done |
| 7 | Performance and quality tiers | 26 Oct | One dial over grid, mesh, tracers, render scale | Done |
| 9 | Release | 28–29 Oct | Merge to `main`, deploy to GitHub Pages, documentation | Done |

**Deviation from plan:** stage 7 was deliberately deferred and built *after* stage 8. The
reason was sequencing, not oversight — quality tiers change mesh detail, and stage 8's
numbers had to be proven independent of mesh detail first. Building 7 first would have
shipped a control that silently moved the physics. (It did expose exactly that bug; see
D19.)

---

## Stage specifications and steps

### Stage 1 — Aircraft and viewer

| | |
|---|---|
| **Specification** | 21 aircraft, 1949–2016, generated from numeric specs; within 0.5 m of published span; watertight, correctly wound geometry |
| **Steps** | Spec schema → fuselage lofting → wing/tail surfaces → nacelles → livery textures → selector UI → orbit viewer |
| **Verification** | `npm run shots` / `views` — headless three-quarter and orthographic captures; geometry asserted finite, wound and closed |
| **Rework** | D1–D5 below (engine count, winglet geometry, livery orientation, UV seam, fuselage mirroring) |

### Stage 2 — Tunnel and speed control

| | |
|---|---|
| **Specification** | Transparent working section sized to each aircraft; counter-rotating fans; 0–1300 km/h; ISA atmosphere giving Mach and Reynolds |
| **Steps** | Fresnel shell → hoops and flow straightener → swept, twisted rotor blades → speed slider → atmosphere module → readouts |
| **Verification** | ISA checked against published sea-level and tropopause values; Sutherland viscosity; blade geometry held to its share of the disc |
| **Rework** | D6 (fan strobing), D7 (working section too short) |

### Stage 3 — Flow solver

| | |
|---|---|
| **Specification** | Incompressible Navier–Stokes; 3-D grid in a tiled 2-D texture atlas; non-dimensional at U = 1; aircraft entered as a signed distance field with fractional occupancy |
| **Steps** | SDF builder (off-thread) → advection pass → pressure projection (Jacobi) → atlas layout → movable flow slice to make it visible |
| **Verification** | `npm run verify:flow` — free stream is 1, flow stagnates at the nose, accelerates over the thickest point, is slower in the wake, momentum conserved |
| **Rework** | D8 (boundary condition), D9 (pressure cleared each step), D10 (slice ignoring airspeed) |

### Stage 4 — Volumetric streamlines

| | |
|---|---|
| **Specification** | 1k–16k GPU tracers; trails that follow the field rather than cutting corners; one shared speed-to-colour ramp |
| **Steps** | Particle state in textures → sunflower seeding at the inlet → midpoint integration with CFL substepping → trail history → segment rendering with seam handling |
| **Verification** | `npm run verify:streamlines` — 9 checks: particles move at field speed, travel scales with tunnel speed, none inside the aircraft, steps short enough, positions finite |
| **Rework** | D11 (golden-ratio stagger correlating with seed angle), D26 (synchronised restart cohort, found much later) |

### Stage 5 — Surface pressure

| | |
|---|---|
| **Specification** | C_p from a panel method on the aircraft's own geometry, not the grid; validated against NACA 0012 and an exact Rankine ovoid; whole aircraft solved in 70–170 ms |
| **Steps** | 2-D section solver → body-of-revolution solver → vortex lattice → assemble all three → bake C_p onto mesh vertices |
| **Verification** | NACA 0012 minimum C_p −0.413 at 11.6% chord against published −0.41 at ~12%; Rankine ovoid mean C_p error 0.007 |
| **Rework** | D12 (answer depending on sampling density), D13 (exhaust plug claiming a pressure it cannot know) |

### Stage 6 — Turbulence and wake

| | |
|---|---|
| **Specification** | Vorticity confinement to resist numerical diffusion; wake shed from solved circulation (Helmholtz); Betz roll-up into one vortex per side; one simulation clock for the whole flow |
| **Steps** | Confinement pass → shed vorticity from dΓ/dy → roll-up at the centroid → Biot–Savart into the grid → cross-flow slice to see it → simulation clock |
| **Verification** | `npm run verify:wake` (symmetry, downwash between tips and upwash outside, strength matches circulation, nothing ahead of the aircraft) and `verify:clock` |
| **Rework** | D14 (filaments one strip inboard), D15 (asymmetric shed sheet), D16 (clock consumed in loop condition), D17 (rake withdrawn at user request) |

### Stage 8 — Fuel-efficiency analytics

| | |
|---|---|
| **Specification** | Induced drag *simulated*; parasite and wave drag *derived* from published correlations; mass/seats/TSFC *published*. Every figure labelled. Fuel per seat per 100 km as headline |
| **Steps** | Drag correlations → wetted area measured off the mesh → cruise conditions → **trim solve** → precomputed dataset → analysis sheet → emphasis chart |
| **Verification** | `verify:analysis` — 17 checks that the chart's marks match its data, axis contains the data, every figure carries provenance. Mean L/D error vs published: **7.4%** |
| **Rework** | D18 (point vortices → sheet panels), D19 (pitch trim), D20 (missing interference and leakage), D21 (nacelle form factor), D22 (lattice inheriting detail level) |

### Stage 7 — Performance and quality tiers

| | |
|---|---|
| **Specification** | Three tiers over grid (64/96/128 cells), obstacle field, mesh detail, tracer count and render scale. **A tier must never change a reported number.** Automatic demotion on evidence, never promotion |
| **Steps** | Tier table → frame meter → pin the analysis to a fixed tessellation → UI control → disable-on-unsupported |
| **Verification** | `verify:quality` — 8 checks: grid shrinks 508k→212k→62k, render scale never rises, **cruise figures identical at every tier**, demotion happens and says why |
| **Rework** | D23 (wetted area moving with mesh detail), D24 (three successive frame-meter measurement faults) |

### Stage 9 — Release

| | |
|---|---|
| **Specification** | Merge to `main`, CI green, deployed to GitHub Pages, documented for a non-specialist |
| **Steps** | Pre-merge full verification → fast-forward merge (35 commits) → diagnose deploy failure → glossary → PDF export |
| **Verification** | CI green on a clean runner; first successful Pages deploy in the repo's history (runs 1–19 had all failed) |
| **Rework** | D25 (flaky test caught pre-merge), D27 (vite preview base path), D28–D29 (legend and slice-control faults) |

---

## Defect and rework register

Every one of these had to be found and redone. Grouped by how they were caught, because
that is the transferable lesson.

### Found by measurement, not by looking

| ID | Stage | Defect | Why it was invisible | Resolution |
|---|---|---|---|---|
| D6 | 2 | Fans appeared to spin backwards or stand still at some speeds | Temporal aliasing: an 11-blade rotor at 60 fps cannot show more than 164 rpm | Angular motion blur; blades 11→7; shaft gain 0.46→0.18 rad/s per m/s |
| D8 | 3 | Flow lost a quarter of its speed before reaching the aircraft | Out-of-range neighbours returned zero velocity, making every domain face a wall | Return the centre cell's velocity instead |
| D9 | 3 | Nothing anywhere exceeded the free stream — impossible around a real body | Pressure field cleared to zero every step; 20 Jacobi sweeps from cold | Carry the pressure field forward between steps. Peak speed 1.00 → 1.07 |
| D12 | 5 | Fuselage pressure depended on how finely it was sampled | A converged-looking answer that moved with resolution | Fixed sampling independent of mesh |
| D18 | 8 | Span efficiency drifted under refinement and never settled | Elliptical validation passed; only real aircraft drifted. Five hypotheses ruled out by measurement first | Trefftz point vortices → constant-strength **vortex sheet panels**. Elliptical now converges 1.1838→1.0116 |
| D19 | 8 | A350 reported e = 0.733 against a near-identical 787 wing's 0.938 | Its wing *alone* gave 0.912 — the error was entirely the tailplane | The aircraft was never trimmed in pitch. Solve for α **and** stabiliser incidence with Cm = 0 |
| D20 | 8 | All 20 aircraft read L/D **above** published after D19 | Two errors had been cancelling: a spurious tail upload stood in for missing drag | Add interference factors and leakage. Mean error 12.8% → **7.4%** |
| D24 | 7 | Frame meter reported 37 fps on a page managing 0.2 | Three separate faults, each looking like noise rejection | (a) read the viewer's clamped delta; (b) *discarded* slow frames, selecting the fast ones; (c) compared the median, which ignores gaps. Now times itself, clamps rather than discards, uses throughput |
| D26 | 4 | Streamlines arrived in dense sheets, then nothing | A shared `uMaxAge` synchronised every particle that never reached the outlet | Per-particle lifetime from the existing stagger. Restart peak 3.8× → 1.3× the mean |

### Found because a number moved when it should not have

| ID | Stage | Defect | Resolution |
|---|---|---|---|
| D21 | 8 | Nacelle form factor ≈ 19 put ¾ of aircraft drag on the engines | Hoerner's 60/f³ runs away below fineness 4. Use Raymer's 1 + 0.35/f |
| D22 | 8 | A 737 MAX reported L/D 16.9 at high detail and 14.6 at low | Lattice inherited the **visual** detail level. Fixed station count, `AERO_STATIONS = 22` |
| D23 | 7 | 787 read 1.6% more wetted area, and 1.6% less L/D, at high detail | Wetted area measured off the display mesh. Pinned to `AERO_DETAIL` |
| D31 | 8 | A filament core measured in panel widths lifted a 777's tip above its root | Washout makes that impossible. Core measured as a fraction of **span** |

### Found by a user looking at the running product

| ID | Stage | Report | Finding |
|---|---|---|---|
| D10 | 3 | "The slice looks the same with the fans stopped as at cruise" | Half by design (non-dimensional solve), half a real bug: the scale uniform was never wired up |
| D17 | 6 | "Undo the streamline rake, the result was not what I expected" | Feature withdrawn — the right call, not a defect |
| D28 | 9 | "Two legends for cross-flow, the speed one should be hidden" | Pushed back: that bar is the streamlines' key. Named each legend's owner instead. **But** checking it found a real fault: the caption named a layer that was switched off |
| D29 | 9 | Slice controls live while the slice is hidden | Disabled and dimmed with the slice |
| D30 | 9 | "The first few seconds don't match the airspeed" | Correct observation of a deliberate choice — the field establishes at a fixed rate. Now labelled rather than hidden |
| — | 4 | "Are the streamlines non-uniform? They look spiral" | **Not a defect.** Sunflower seeding is uniform to within 13%; the spirals are parastichies, an artefact of optimal uniformity |

### Process failures — mine, not the code's

| ID | Defect | Lesson |
|---|---|---|
| D25 | A test timed out at 6.5 s against a 5 s default on a busy machine | A test whose result depends on machine load is no test. Explicit timeouts on seven heavy lattice tests |
| D27 | `vite preview` served every asset as an SPA fallback — **no application JavaScript ran at all** during verification | `command` is `'serve'` for preview as well as dev. Every `verify:*` run had been measuring an empty page |
| D32 | Piped `npm test` through `grep` into a `&&` chain; the pipe hid the exit code and three failing tests were committed | Never mask an exit code |
| D33 | Claimed in a commit message that a core-radius fix solved the A380; it had not | Corrected in a follow-up. Do not claim a fix that was not measured |
| D34 | A heredoc replacement produced an 885,000-line source file | Restored from git; redone as a script file asserting a unique match |
| D35 | Reported a bug from reading a screenshot; the DOM showed the state machine was correct | Query the state, do not judge from pixels |

---

## Verification infrastructure built along the way

Not part of the product, and the reason most of the defects above were findable at all.

| Asset | Count | Purpose |
|---|---|---|
| Unit and integration tests | **333** across 23 files | Physics held to results known before computers: elliptical minimum induced drag, 2π lift slope, Prandtl's biplane interference, NACA 0012 ordinates |
| Headless verification scripts | **7** (`verify:flow`, `:streamlines`, `:pressure`, `:wake`, `:clock`, `:analysis`, `:quality`) | Drive the built app in Chromium and *measure* physics, not screenshots |
| Precomputed dataset guard | 1 | Recomputes the whole 21-aircraft roster on every test run; fails if the committed figures drift by >0.5% |
| CI + deploy pipeline | 2 workflows | Typecheck, tests, build on every push; deploy to Pages from `main` |

---

## Outstanding, and honestly stated

| Item | Status |
|---|---|
| 1950s aircraft read 12–24% high on L/D | **Known, not corrected.** Excrescence drag of a riveted airframe is not modelled. An era factor tuned until the chart fits would not be a measurement |
| A340 reads +19% | Outlier that era does not explain. Open |
| Comet trims to a 12% tail download | Against 2–6% for the rest. Open |
| Span efficiency uncertain by ±0.03 | Measured, not assumed: real aircraft do not refine monotonically because planform breaks move relative to grid points |
| Concorde not estimated | At Mach 2.02 the correlations return wave drag 27× the aircraft's weight. Supersonic wave drag needs the volume distribution — a different calculation |
| Analytic fallback for machines without a GPU solver | Promised in an early comment, **withdrawn** rather than left standing |
