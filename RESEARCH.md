# The reasoning behind the simulator

*How the aerodynamics research shaped what the web application actually does.*

**Research question.** How can the principles of aerodynamics and engineering be used to
increase the fuel efficiency of commercial airplanes while maintaining passenger capacity,
comfort and safety?

This document is the chain of reasoning from that question to the product: what the
physics says, which parts of it can be computed in a browser, why the application is built
out of three different methods rather than one, and where each idea from the research
appears on screen. Terms are defined on first use; [GLOSSARY.md](GLOSSARY.md) carries
fuller definitions of all 58.

---

## 1. Why the question becomes a drag question

An airliner in cruise is in equilibrium. It is neither climbing nor accelerating, so two
balances hold at once:

- **Lift equals weight.** The wing must hold up whatever the aircraft weighs.
- **Thrust equals drag.** The engines must exactly cancel the resistance of the air.

Fuel is burned to make thrust, so fuel burn is set by drag. Spelled out over a distance:

> fuel per kilometre = (specific fuel consumption) × (drag)

and drag, for a given weight, is governed by the ratio of lift to drag — **L/D**. An
aircraft with L/D of 20 needs one newton of thrust for every twenty newtons it weighs.
Doubling L/D halves the fuel for the same journey.

This is what turns a broad question about efficiency into something a simulator can
attack. "More efficient" is vague. "Higher L/D at the cruise condition, at the same seat
count" is a number, and a number can be computed, checked against published figures, and
compared across seventy years of aircraft.

It also fixes the unit the whole project reports in. The question says *while maintaining
passenger capacity*, so efficiency cannot be measured per aircraft — a bigger aeroplane
burning more fuel may still be carrying far more people. Everything is reported as
**kilograms of fuel per seat per 100 km**, which is the only form in which a 1949 Comet
and a 2016 737 MAX can be fairly compared.

---

## 2. The kinds of drag, and why the distinction is the whole argument

Drag is not one thing. It is several physically distinct losses that happen to add up, and
they matter separately because **each one responds to a different design decision**. If
the project reported a single drag number, it could show *that* aircraft improved but
never *why* — and the "why" is the research question.

### 2.1 Induced drag — the price of lift

A finite wing makes lift by having higher pressure underneath than above. At the wingtip
that difference has nowhere to go but around the tip, which sets the air rotating. Those
vortices trail behind the aircraft and tilt the local airflow downwards over the wing
(*downwash*). The lift force, being perpendicular to the local flow, is tilted backwards
with it. The backwards component is **induced drag**: it is not friction, it is the
energy left in the rotating wake.

It depends on only three things:

> induced drag = lift² ⁄ (q · π · b² · e)

where *q* is dynamic pressure, *b* is the **wingspan**, and *e* is the **span efficiency**
— how evenly the lift is spread across the span, with 1.0 being the theoretical best. Wing
*area* does not appear. Span does, and squared.

**Design consequences:** long thin wings; loading spread smoothly from root to tip;
wingtip devices that make the tip behave as if the span were longer. Induced drag falls as
speed rises, so it dominates at low speed and is a modest but far from negligible share at
cruise.

### 2.2 Parasite drag — the price of existing

Everything that is not lift-dependent. It has three parts, all proportional to how much
surface the air has to flow over (**wetted area**) and to the square of speed:

- **Skin friction.** Air sticks to the surface (*no-slip*), so a thin **boundary layer**
  forms in which speed goes from zero at the skin to free-stream just above it. Dragging
  that layer along costs force. At cruise Reynolds numbers of about 5 × 10⁷ the layer is
  turbulent over essentially the whole aircraft.
- **Form (pressure) drag.** A thick or blunt body distorts the pressure field so that the
  boundary layer does not fully recover its pressure at the rear. Handled as a *form
  factor* multiplying skin friction — thickness, fineness and sweep all enter here.
- **Interference.** Where two surfaces meet, their boundary layers merge into a thicker
  one that separates more readily. A podded engine on a pylon under a wing makes two such
  junctions and is the worst offender on a transport.

**Design consequences:** smaller wetted area for the same job; slender bodies; thin
sections; clean junctions and fillets; sealed panel joints and flush rivets.

### 2.3 Wave drag — the price of speed

Air is compressible. Even at a cruise Mach of 0.78 the flow accelerating over the upper
surface of a wing can reach the local speed of sound. When it does, it must return to
subsonic through a **shock wave**, and a shock is a thermodynamic loss. The drag rise is
abrupt: past the **drag-divergence Mach number** it grows roughly as the *fourth power* of
how far past you are. Five per cent past costs little; fifteen per cent costs eight times
as much.

**Design consequences:** sweep the wing, so the section sees a slower component of the
stream; make it thinner; and — the great post-war advance — reshape the section itself so
that it carries its lift without the violent acceleration that causes the shock. This is
the **supercritical** airfoil, and it is worth about 0.08 in Mach number, which at a fixed
cruise speed is the difference between flying past drag divergence and flying short of it.

### 2.4 Why the split is the finding

Three losses; three different cures. The research conclusion the whole application is
built to demonstrate is that **the fuel gain from 1949 to today was not one invention but
the simultaneous attack on all three**, and that the balance between them shifts as the
aircraft improve. That is a claim about numbers, and numbers are what the simulator
produces.

---

## 3. Why one method cannot produce all three

The natural instinct is to simulate the air, measure the pressure on the aircraft's skin,
add it up, and read off the drag. This does not work, and the reason is not a limitation
of the browser.

### 3.1 d'Alembert's paradox

Integrate the pressure of an **inviscid** (frictionless) flow over any closed body and the
answer is exactly zero drag. The pressure that pushes backwards on the front is exactly
balanced by pressure pushing forwards on the back. This is not a numerical error; it is a
theorem, and *every* inviscid method must obey it. Real pressure drag exists only because
the boundary layer thickens and changes the pressure field at the rear — and resolving a
boundary layer a hundred-thousandth of a chord thick is far beyond anything a web page can
do.

**So parasite drag can never come from this project's own flow solver.** Recognising that
early is what stopped the project from spending its effort refining a number that was
guaranteed to be zero.

### 3.2 Resolution

A real airliner at cruise sits at Reynolds 5 × 10⁷. A grid fine enough to resolve its
boundary layer would need more cells than a browser has memory for, by several orders of
magnitude. Meanwhile a 737's wing is *thinner than one grid cell* at any resolution a
browser can run — so a no-slip wall on it grows a numerical shear layer metres thick and
buries the surface pressure signal entirely. This was measured, and it got worse as the
grid was refined.

### 3.3 The resolution adopted: three methods, one field

| Quantity | Method | Status on screen |
|---|---|---|
| The visible flow — streamlines, wake, slice | Incompressible Navier–Stokes on a 3D grid, solved on the GPU | **Simulated** |
| Surface pressure, span loading, **induced drag** | Vortex lattice, wake integrated in the Trefftz plane | **Simulated** |
| **Parasite** and **wave** drag | Published handbook correlations | **Derived** |
| Mass, seats, fuel consumption, span, wing area | Manufacturer data | **Published** |

Each is the right tool for its own job, and each is *labelled* on screen so a viewer is
never misled about which is which. The vortex lattice is not a compromise: it is the
method the aircraft in the roster were actually designed with, and it is used here for
exactly what it is good at — attached flow on a slender wing at a small angle, which is
cruise.

---

## 4. Coherence: everything reads the same air

The project's governing rule was *physical consistency over looking pretty*. In practice
that means a single solved velocity field feeds every visual: the streamlines, the
coloured slice, the swirl behind the wingtips and the surface-pressure colouring are all
different views of one solution, so they cannot contradict one another. A wingtip vortex
visible in the smoke is the same circulation the lattice solved and the same circulation
that appears in the induced-drag figure.

The alternative — animating plausible-looking air and separately printing numbers from a
lookup table — would have been far easier and would have been a demonstration, not an
experiment.

The same rule forced a subtler fix. Wetted area is measured off the actual triangle mesh,
which is a feature: it accounts for the shape really built. But it means the number depends
on how finely that shape was tessellated — a 787 at high detail has 1.6% more wetted area,
and 1.6% more parasite drag, than at low. Once quality settings let a viewer change mesh
detail, a *rendering* setting was steering the *physics*. The aerodynamic measurement is
now pinned to one detail level regardless of what is being displayed.

---

## 5. The aircraft has to be flown, not described

An aircraft is not in equilibrium merely because its wing can generate lift. It must be
**trimmed**: the lift must equal the weight *and* the pitching moments about the centre of
gravity must cancel, which the horizontal tailplane does by carrying a small load of its
own.

This was originally skipped, and the error it caused is instructive. Untrimmed, the model
let the tailplane carry whatever lift happened to fall out — an A340 carried 8% of its lift
*downward*, a 737 MAX 7% *upward*. A short-span surface carrying several per cent of the
lift is very expensive in induced drag, and it wrecked the modern, highly loaded aircraft
worst: an A350 reported span efficiency 0.733 against 0.912 for its wing alone, while a
near-identical 787 wing read 0.938. That was a difference between the models, not between
the aeroplanes.

Solving properly for angle of attack *and* stabiliser setting together, with the centre of
gravity at 25% of the mean aerodynamic chord for every aircraft, fixed it: every aircraft
now carries a small download, two to six per cent of weight for nineteen of the twenty, and
the A350's span efficiency reads 0.982.

Removing that error uncovered a second one hiding behind it. With the spurious tail upload
gone, **all twenty aircraft reported L/D above the published figure** — twenty out of
twenty is a missing term, not scatter. The component build-up had no interference factors
and no leakage allowance; the bogus tail load had been standing in for them. Adding both,
with published values and no tuning, took the mean error from 12.8% to 7.4%.

Two errors had been cancelling. Neither was visible until the other was fixed, and neither
was findable by looking at the screen.

---

## 6. From drag to the answer

With the aircraft trimmed, the drag assembled and the published fuel consumption applied:

> fuel per seat per 100 km = (TSFC × total drag × 100 km ⁄ speed) ⁄ seats

Every one of the 21 aircraft is solved this way, from the same code the application runs,
and charted against the year it first flew.

### What comes out

| | 1949 Comet 1 | 2016 737 MAX 8 |
|---|---|---|
| Fuel per seat per 100 km | **8.5 kg** | **1.3 kg** |

A factor of about six. The chart makes the shape of the improvement visible: a steep fall
through the 1960s, then a slower, harder-won decline that is still going. It is not a
clean curve, and the scatter is itself informative — long-haul widebodies sit above
short-haul narrowbodies of the same era, because carrying the fuel for a long flight costs
fuel.

The drag breakdown shows *where* it came from, and this is the part that could not have
been guessed:

| | Induced share | Parasite share |
|---|---|---|
| Comet 1, Caravelle (1949–55) | 20–21% | 79–80% |
| 707, DC-8, 727, 747, A300 (1957–72) | 29–38% | 62–71% |
| Modern narrowbodies (737 MAX, A320neo) | 32–33% | 67–68% |
| Modern widebodies (787, A350, A380) | 40–50% | 50–60% |

Parasite drag has been attacked so successfully — smaller wetted area for the seats
carried, cleaner surfaces, better junctions — that **induced drag has grown from about a
fifth of the total on the earliest jets to a third on modern narrowbodies and a half on the
largest widebodies**. That is precisely why the modern design levers are the induced ones:
high aspect ratio, long carbon-fibre wings, sharklets and raked tips. The research prediction and the model's own numbers agree, and the model was not told
to produce that result.

A second finding is one of silence. **Wave drag is zero for every subsonic aircraft in the
roster at its own cruise condition.** That is not the model failing to find any: it is the
correct answer, and it is a design result. Every one of these aircraft cruises just below
its own drag-divergence Mach, because cruising past it would be ruinous and cruising far
below it would waste the speed. Sweep, thinness and supercritical sections are what let
later aircraft put that boundary at a higher Mach number — the benefit shows up as speed
gained rather than drag paid.

---

## 7. Checking it

The model is checked against results that were known before computers existed, because
those are the ones a new piece of software cannot have been accidentally fitted to:

- An **elliptical planform** reaches the theoretical minimum induced drag.
- The **lift-curve slope** approaches 2π per radian as the span grows.
- **Prandtl's biplane interference factor** is reproduced at both of its exact limits.
- A **NACA 0012** section reproduces its measured pressure distribution.
- A **Rankine ovoid** matches its closed-form solution.

Against published cruise L/D for the whole roster, the mean absolute error is **7.4%**.
Aircraft from 1980 onwards land within a few per cent; several within 1%.

### The residual has a shape, and the shape is informative

The 1950s aircraft read **12–24% too good**. The likeliest reason is that the model gives
every aircraft a modern skin: *excrescence drag* — protruding rivet heads, unsealed panel
joints, the thousand small roughnesses of a 1949 airframe — is not modelled, and it was a
far larger share of drag then than now.

One line of code would close that gap. It was not added, and the reason is methodological:
**a correction factor tuned until the chart looks right is not a measurement.** Published
as an open error, the gap is evidence about what the model omits. Tuned away, it would be
evidence about nothing. The A340 at +19% is a second outlier that era does not explain, and
it is recorded as unexplained rather than quietly smoothed.

The span efficiency is honestly bounded too: converged in method but not in grid, worth
**±0.03**, which is about ±1% on L/D. Values slightly above 1.0 in the results are inside
that band — discretisation, not a wing beating the theoretical minimum.

---

## 8. What the model will not claim

Stating limits is part of the method, not an apology appended to it.

- **Supersonic flight.** Concorde is in the roster and is deliberately left blank. At Mach
  2.02 these correlations describe the start of the transonic rise, not supersonic flow,
  where wave drag comes from the volume distribution along the whole aircraft and needs a
  different calculation. The application prints the reason where the number would be.
- **Stall and separation.** An inviscid method has no mechanism for the flow breaking
  away. The safety half of the research question therefore cannot be tested directly —
  although the *wing twist* that guards against tip stall is modelled, and its fuel cost is
  measured.
- **Comfort.** Cabin noise, cabin pressure and ride quality are not modelled at all. This
  is the real gap against the original question, and it is recorded as unmet rather than
  claimed.

---

## 9. Where the research appears in the product

| Research idea | What it became on screen |
|---|---|
| Lift = weight, thrust = drag at cruise | Every aircraft is trimmed to its own cruise weight before anything is reported |
| Induced drag ∝ lift²/span² | Span, aspect ratio and wingtip device are selectable inputs; the wake rolls up and the swirl is visible |
| Span efficiency measures how evenly lift is spread | Reported as a simulated figure, with its ±0.03 band stated |
| Skin friction over wetted area | Wetted area measured off the real mesh; drag broken down by component in the analysis sheet |
| Interference at junctions | A separate factor per component; nacelles carry the largest, and the breakdown shows it |
| Drag divergence and the supercritical section | Airfoil family is a selectable property and moves the divergence Mach the sheet reports |
| Drag is several distinct losses | The analysis sheet splits induced / parasite / wave rather than printing one number |
| Three methods of differing confidence | Every figure carries a badge: **simulated**, **derived** or **published** |
| Efficiency must hold seat count constant | The headline unit is fuel per seat per 100 km, never per aircraft |
| Inviscid methods cannot give parasite drag | Stated in the interface beside the figures, not buried in a footnote |

---

## 10. Method, and what it cost

The working rule throughout was **measure, don't eyeball**. It is institutionalised as 333
automatic tests and seven programs that drive the live page and measure what it actually
renders.

That rule earned its keep repeatedly, because the most damaging faults in this project were
all invisible:

- The preview server returned the page's HTML for every file request, so **no application
  code ran at all** — and every verification script had been dutifully measuring a blank
  page.
- The frame-rate meter reported 37 fps on a page running at 0.2 fps, because it was
  discarding the slow frames it existed to detect.
- The two cancelling trim errors in §5, each of which hid the other.

None of these would have been caught by looking at the screen and finding it plausible. The
airflow looked convincing throughout.

---

## 11. Open questions

1. **The 1950s gap.** Excrescence drag is the hypothesis; it has not been tested. Modelling
   it properly from rivet and joint counts would be the honest fix.
2. **The A340 at +19%.** Era does not explain it. Unresolved.
3. **The Comet's 12% tail download**, where every other aircraft needs 2–6%. Its tail is
   small and its wing root chord long, so the moment arm the model gives it is short —
   likely a geometry artefact, not yet confirmed.
4. **Span efficiency grid convergence.** Refinement is not clean for a real planform
   because results depend on where planform breaks fall relative to grid points, and
   Richardson extrapolation does not remove the scatter.
5. **Comfort and safety.** The half of the research question the simulator does not reach.

---

## Conclusion

The research says fuel efficiency is an L/D problem; that L/D is set by three physically
distinct drags; that each yields to a different design lever; and that no single
browser-runnable method can compute all three. The application is built in exactly that
shape — one coherent airflow field, a vortex lattice for what can be simulated, cited
correlations for what cannot, published data labelled as such, and every limit stated where
a viewer will see it.

What it shows is a six-fold improvement in fuel per seat since 1949, achieved by attacking
all three drags at once, and a shift in their balance that explains why today's new wings
are long, thin and tipped with devices: parasite drag has been beaten down so far that the
price of lift itself is now the biggest share left to pay.
