# The reasoning behind the simulator

*The engineering ideas the project is built on, and where every part of the finished
product comes from.*

**Research question.** How can the principles of aerodynamics and engineering be used to
increase the fuel efficiency of commercial airplanes while maintaining passenger capacity,
comfort and safety?

This document explains the thinking that turned that question into a working wind tunnel
in a web page: what the physics says, what a browser can honestly compute, and which part
of the finished product each idea became. [GLOSSARY.md](GLOSSARY.md) defines the terms.

---

## 1. Why the question becomes a question about drag

A plane flying level is in balance. Two things are true at the same time:

- The wings hold up exactly what the plane weighs.
- The engines push forward exactly as hard as the air holds the plane back.

Fuel is burned to push forward. So fuel burn is set by how hard the air holds the plane
back — by **drag**. Make a plane that slips through the air more easily for the same
weight and it burns less fuel for the same journey. That ratio, lift over drag, is the
single number that decides how efficient an airliner is.

That is what makes the question answerable. "More efficient" is an opinion. "Holds more
weight up for less drag" is a measurement.

It also decides what the project reports. The question says *while maintaining passenger
capacity*, so efficiency cannot be counted per plane — a bigger plane burns more fuel and
may still be doing far better, because it is carrying far more people. Everything in the
application is reported **per seat**, which is the only fair way to put a 1949 airliner
next to a 2016 one.

---

## 2. Three kinds of drag, and why the difference is the point

Drag is not one thing. It is several separate losses that happen to add up — and they
matter separately, because **each one is cured by a different piece of engineering**. A
single drag number could show *that* planes got better. Only the breakdown shows *why*,
and the why is the research question.

### The price of lift

A wing lifts by holding higher pressure underneath than above. At the wingtip that
difference escapes around the end, and the air starts spinning. Those spinning trails
drag behind the plane and tip the airflow slightly downward over the wing, which tips the
lift force slightly backwards. The backwards part is **induced drag**. It is not rubbing
or friction — it is energy left behind in spinning air.

What it depends on is short: how much weight is being held up, how far apart the wingtips
are, and how evenly the lifting work is shared along the wing. Wing *area* does not come
into it. Span does.

> **Cured by:** long, slender wings. Lift spread smoothly from root to tip. Wingtip
> devices that make the tip behave as though the wing were longer than it is.

### The price of existing

Air sticks to a surface. A thin layer of slowed-down air forms over every part of the
plane, and dragging that layer along costs force. Thick or blunt shapes cost more than
slender ones. Corners where two parts meet cost more again, because the slowed layers
from both merge into one thicker, stickier layer. Gaps, rivet heads and unsealed joints
all add their own small share. Together this is **parasite drag** — what the plane costs
simply by being there, lift or no lift.

> **Cured by:** less surface for the same number of seats. Slender bodies and thin wings.
> Smooth joins where parts meet. Flush, sealed skin.

### The price of speed

Air can be squeezed. Even well below the speed of sound, the air racing over the top of a
wing can reach it locally, and when it slows back down it does so through a sudden jump
that throws energy away. The penalty is not gentle: once a plane passes its own limiting
speed, the cost climbs very steeply for every extra bit of speed. This is **wave drag**.

> **Cured by:** sweeping the wing back, so the wing meets slower air than the plane is
> actually flying through. Making it thinner. And — the great post-war advance — reshaping
> the wing section itself so it can carry its load without the violent speed-up that causes
> the jump in the first place.

### Why it matters that there are three

Three losses, three different cures, and no cure helps with the others. A wing long enough
to beat the first is heavy and has a lot of surface, which hurts the second. A wing thin
enough to beat the third is harder to build strong and has less room for fuel. **Designing
an airliner is choosing a balance between them**, and the way that balance has shifted over
seventy years is exactly what the application sets out to show.

---

## 3. What a web page can honestly compute

The obvious plan is to simulate the air, look at the pressure pushing on the plane's skin,
add it up, and read off the drag. This does not work, and the reason is not that browsers
are slow.

**Simulated air with no stickiness gives exactly zero drag.** If the air is treated as
perfectly slippery, the pressure pushing backwards on the front of a shape is precisely
cancelled by pressure pushing forwards on the back. The answer is not approximately zero;
it is exactly zero, every time, and it has been known to be so since the eighteenth
century. Real pressure drag exists only because that thin sticky layer changes the picture
near the back — and that layer, on a real airliner, is about a hundred-thousandth of the
width of the wing. Nothing running in a browser can resolve it.

There is a second wall. The grid of cells the air is solved on cannot be made fine enough:
an airliner's wing is **thinner than a single cell**. Trying to treat it as a solid wall
smears the pressure signal away completely — and this was measured, and it got worse the
finer the grid was made.

Recognising both walls early is what stopped the project from spending months polishing a
number that was guaranteed to come out zero.

---

## 4. The answer: several methods, one airflow

So the application does not use one method. It uses four kinds of knowledge, each applied
to the job it is genuinely good at, and **each one labelled on screen so no one is misled
about which is which**.

| On screen | Where it comes from | Why this source |
|---|---|---|
| The moving air: streamlines, the slice, the wake | The equations of fluid motion, solved on a grid of cells by the graphics card | The only way to get a whole flow field to look at and read from |
| Surface pressure, how the load is shared along the wing, and **induced drag** | A lattice of horseshoe-shaped vortices covering the wing, solved so that no air passes through it | **This is the method these planes were actually designed with.** It is exactly right for smooth flow over a slender wing at a small angle — which is cruise |
| **Parasite** and **wave** drag | Published handbook formulas, each cited in the code | An honest substitute for something no inviscid method can produce. These are the same formulas a design office used before modern computing |
| Weight, seat count, engine fuel consumption, span, wing area | Manufacturer data | Facts, not estimates. Never adjusted to make the results agree |

The handbook formulas are not a shortcut invented for this project. Each is a known result
with a name behind it: a standard curve for how much the sticky layer costs at a given
size and speed; shape corrections for how much extra a thick body, a thin wing, or an
engine pod costs; a correction for the corners where parts meet; a formula for the speed at
which a wing of a given thickness and sweep starts making shock waves; and one for how
steeply the cost climbs after that. Where the code uses one, the comment beside it names it
and says what it is worth and where it stops being valid.

### One airflow behind everything

The rule the project was built on was *physical consistency over looking pretty*. In
practice that means **one solved airflow feeds every single thing on screen**. The smoke
trails, the coloured slice, the swirl behind the wingtips and the pressure colours on the
skin are all views of the same answer, so they cannot disagree with each other. The swirl
you can see behind a wingtip is the same spinning air that produced the induced drag figure
in the analysis sheet.

The easy alternative — animating convincing-looking air and separately printing numbers
from a table — would have been a demonstration dressed up as an experiment.

That rule caught a subtle fault, too. Surface area is measured off the actual 3D shape,
which is good: it counts the plane that was really built, not a tidy formula for one. But
it means the answer depends on how finely that shape was divided into triangles. Once the
quality settings let a viewer change that, a *picture* setting was quietly changing the
*physics*. The measurement is now locked to one setting no matter what is being displayed.

---

## 5. The plane has to be flown, not described

A plane is not in balance just because its wing can make lift. It also has to be **trimmed**
— the tail has to carry a small load of its own to stop the nose pitching up or down. Every
airliner cruises with its tail pushing gently downward, and that costs fuel.

The project originally skipped this, and the mistake is worth recording because of how it
was found. Left untrimmed, the tail carried whatever load happened to fall out of the
arithmetic — on some planes pushing down, on others pushing up, by a lot. A tail is short
and so is very expensive at making lift, so this wrecked the results, and it wrecked the
newest planes worst of all. Two nearly identical modern wings came out far apart. That was
a difference between the models, not between the aeroplanes.

Solving properly — finding the nose angle **and** the tail setting together, so the weight
is held up with nothing left over trying to rotate the plane — fixed it.

And fixing it uncovered a second mistake hiding behind the first. With the false tail load
gone, **every single plane came out better than its published figure** — all of them, which
means something is missing, not that the results are noisy. The missing pieces were the
costs of corners and of leaks: the false tail load had been standing in for them. Adding
them, with published values and nothing tuned, brought the results into line.

Two mistakes had been cancelling each other out. Neither was visible until the other was
fixed, and neither could have been found by looking at the screen, because the airflow
looked convincing the whole time.

---

## 6. From drag to the answer

Once the plane is trimmed, the drag is assembled and the engine's published fuel
consumption is applied, the whole thing comes down to one line: fuel burned depends on how
hard the engines must push, and how thirsty they are while pushing. Divide by seats, and
every airliner in the roster can be put on one chart against the year it first flew.

That chart is the argument the project exists to make. What it shows is that a seat flown
today costs roughly **one sixth** of the fuel a seat cost in 1949 — and the drag breakdown
beside it shows that this did not come from one clever invention. It came from attacking
all three drags at once, over decades: better wing sections and sweep pushing back the
speed limit, cleaner and smaller surfaces cutting the cost of simply existing, longer and
better-loaded wings cutting the price of lift, and far more efficient engines turning less
drag into much less fuel.

The breakdown also shows something that could not have been guessed: **the balance has
shifted**. The cost of simply existing has been cut back so successfully that on a modern
airliner the price of lift is now a much bigger share of the total than it was on the first
jets. That is the reason today's new wings are so long and slender, and why so much
attention goes to their tips. The model was not told to produce that result; it fell out of
it.

One more result is a silence. **No subsonic plane in the roster pays any wave drag at its
own cruising speed.** That is not the model failing to find any — it is the right answer,
and it is itself a design result. Every one of these planes cruises just below its own
limiting speed, because going past it would be ruinous and staying far below it would waste
speed that was paid for. The benefit of sweep, thinness and better wing sections shows up
as *speed gained*, not as drag saved.

---

## 7. Checking it against things known before computers

A model can always be made to agree with the thing it was built from. So it is checked
against results that were established long before this project, or any computer, existed —
cases with exact known answers that it could not have been accidentally fitted to:

- A wing of ideal shape reaches the theoretical best possible value for the price of lift.
- A long wing's lift grows with angle at the rate classical theory says it must.
- Two wings stacked above one another interfere with each other by exactly the amount a
  century-old result predicts, at both ends of the range.
- A standard test wing section reproduces the pressure pattern measured on it in a real
  wind tunnel.
- A simple rounded body reproduces its exact pencil-and-paper solution.

Against published figures for the whole roster, the model lands close for modern aircraft —
several within a per cent or so.

**The error that is left has a shape, and the shape is informative.** The oldest aircraft
come out flattered: the model gives every plane a modern skin, and a 1949 airframe was
covered in protruding rivets and unsealed joints that are not modelled at all. That was a
much bigger share of drag then than now.

One line of code would make that gap disappear. It was not added, and this is a deliberate
methodological choice: **a correction invented until the chart looks right is not a
measurement.** Left in the open, the gap is honest evidence about what the model leaves
out. Tuned away, it would be evidence about nothing. One other aircraft is also out by more
than its age explains, and it is recorded as unexplained rather than quietly smoothed over.

---

## 8. What the model refuses to claim

Stating the limits is part of the method, not an apology stuck on the end.

- **Supersonic flight.** Concorde is in the roster and is deliberately left blank. Past the
  speed of sound the formulas here stop describing reality, because wave drag then depends
  on how the plane's bulk is distributed along its whole length and needs a different
  calculation. The application prints the reason where the number would have been, rather
  than printing a wrong number.
- **Stalling.** The method has no way of representing air breaking away from a wing. The
  safety half of the research question therefore cannot be tested head-on — although the
  built-in twist that protects a wing from stalling at the tip first *is* modelled, and
  what it costs in fuel *is* measured.
- **Comfort.** Cabin noise, cabin pressure and ride quality are not modelled at all. This
  is the real gap against the original question, and it is written down as unmet rather
  than claimed.

---

## 9. Where every idea ended up in the product

| Engineering idea | What it became |
|---|---|
| A plane in level flight holds up its own weight | Every aircraft is trimmed to its real cruise weight before anything is reported |
| Induced drag depends on span and how evenly lift is shared | Span, slenderness and wingtip device are properties you can select; the swirl they produce is visible in the tunnel |
| Lift spread evenly across the span is the ideal | Reported as a measured figure, with an honest uncertainty band stated beside it |
| The sticky layer costs force over every surface | Surface area measured off the real 3D shape; drag broken down by which part of the plane it came from |
| Corners between parts cost extra | A separate penalty for each junction; engine pods carry the largest, and the breakdown shows it |
| Wings start making shock waves at a speed set by thickness and sweep | Wing section family is a selectable property, and changing it moves the limiting speed the sheet reports |
| Drag is several separate losses | The analysis sheet splits them apart rather than printing one number |
| Different knowledge has different confidence | Every figure wears a badge: **simulated**, **derived** or **published** |
| Efficiency must hold seat count constant | The headline figure is per seat, never per plane |
| An inviscid method cannot produce parasite drag | Said plainly in the interface, next to the figures, not hidden in a footnote |

---

## 10. How it was kept honest

The working rule throughout was **measure, don't eyeball**: hundreds of automatic tests,
plus a set of programs that drive the real page in a real browser and measure what it
actually draws.

That rule earned its keep, because the worst faults in this project were all invisible:

- For a while the preview server returned the page's own HTML in place of every file, so
  **none of the application's code ran at all** — and every checking program had been
  dutifully measuring a blank page.
- The frame-rate meter reported a smooth 37 frames a second on a page that was managing
  about one frame every five seconds, because it was throwing away exactly the slow frames
  it existed to catch.
- The two cancelling trim mistakes in §5, each of which hid the other.

Not one of these would have been caught by looking at the screen and finding it plausible.
The airflow looked convincing throughout.

---

## 11. Still open

1. **The oldest aircraft read too well.** Rivets and unsealed joints are the suspected
   cause; that has not been proven, and modelling them properly would be the honest fix.
2. **One aircraft is out by more than its age explains.** Unresolved.
3. **One aircraft needs a much larger tail load than any other** — probably an artefact of
   the shape the model builds for it, not yet confirmed.
4. **The measure of how evenly lift is shared is not fully settled** on a real wing shape,
   because the answer shifts slightly depending on where the wing's kinks fall relative to
   the calculation grid.
5. **Comfort and safety** — the half of the research question the simulator does not reach.

---

## Conclusion

The engineering says efficiency is a drag problem; that drag is three separate losses, each
answering to a different design decision; and that no single method a web page can run will
produce all three. The product is built in exactly that shape:

**one airflow behind everything on screen · a real design-office method for what can be
simulated · published formulas, named and cited, for what cannot · manufacturer data
labelled as such · and every limit stated where a viewer will actually see it.**

What it shows is that a seat today flies on a fraction of the fuel it needed in 1949, won
by attacking all three drags together — and that the balance between them has moved far
enough that the price of lift is now the biggest share left to pay.
