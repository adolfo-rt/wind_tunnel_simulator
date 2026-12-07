# The aerodynamics of airliner efficiency

*The theory the project is built on — how a wing makes lift, where drag comes from, and
what seventy years of engineering did to fuel per seat.*

---

## 1. The shape of a wing

A cross-section of a wing is called an **airfoil**, and it has two reference lines.

The **chord line** is the straight line from the sharpest point at the front — the leading
edge — to the point at the back, the trailing edge. It is the wing's baseline, and its
length is the **chord**.

The **camber line** (or mean line) is drawn halfway between the upper and lower surfaces,
all the way from front to back. If the airfoil is symmetrical, the camber line lies exactly
on top of the chord line. If the upper surface is more curved than the lower one — which it
is on almost every wing — the camber line arches above the chord line. That arch is
**camber**, and it is what lets a wing produce lift even when it is pointing straight into
the wind.

The **angle of attack** is the angle between the chord line and the air coming at the wing.
It is *not* the angle of the wing relative to the ground, and it is not the climb angle. A
plane flying straight and level still holds a small positive angle of attack, because that
is what it needs to hold its weight up.

Angle of attack is the pilot's main lift control:

- Increase it, and the air is turned more sharply, so lift increases. For a thin section,
  the lift coefficient rises by roughly 0.1 for every extra degree.
- Keep increasing it, and eventually the air can no longer follow the curve of the upper
  surface. It breaks away, lift collapses and drag rises sharply. This is the **stall**,
  and for a typical section it happens somewhere around 15°.
- In cruise an airliner sits at only about 2–3°. As fuel burns off the aircraft gets
  lighter, so it needs less lift, so it either climbs higher or flies at a slightly smaller
  angle.

---

## 2. Speed and pressure are linked

This is the single most important relationship in the whole subject, and it is often stated
backwards. The rule is:

> **Where air speeds up, its pressure falls. Where air slows down, its pressure rises.**

The reason is conservation of energy. A parcel of air moving along has energy in two forms:
the push of its static pressure, and the energy of its motion. Nothing is adding or
removing energy as it flows smoothly past a wing, so if one form goes up the other must
come down. Written as **Bernoulli's equation**:

> **p + ½ρv² = constant**

- **p** is the static pressure — the ordinary pressure a gauge would read, in pascals.
- **ρ** (rho) is the density of the air, about 1.225 kg/m³ at sea level.
- **v** is the speed of the air, in metres per second.
- **½ρv²** is called the **dynamic pressure**, written **q**. It is the pressure energy
  stored in the motion.

### Working it through with real numbers

Take a wing moving through sea-level air at **100 m/s** (360 km/h).

**Step 1 — the dynamic pressure of the oncoming air.**

> q = ½ × 1.225 × 100² = **6,125 Pa**

**Step 2 — over the top of the wing.** The curve of the upper surface squeezes the air into
a narrower channel between the wing and the undisturbed air above it. The same amount of
air has to get through a smaller gap, so it must speed up. Say it reaches **120 m/s**.

> ½ρv² = ½ × 1.225 × 120² = 8,820 Pa

The two terms must still add to the same total, so the static pressure has to fall by the
difference:

> 8,820 − 6,125 = **2,695 Pa lower than the surrounding air**

**Step 3 — under the wing.** The lower surface is flatter, and the air there is slowed
slightly. Say it drops to **90 m/s**.

> ½ρv² = ½ × 1.225 × 90² = 4,961 Pa

So the static pressure there *rises*:

> 6,125 − 4,961 = **1,164 Pa higher than the surrounding air**

**Step 4 — add them up.** The wing is being sucked upward from above and pushed upward from
below:

> 2,695 + 1,164 = **3,859 Pa of net upward pressure**

On a wing of 100 m² that is 385,900 newtons — enough to hold up about **39 tonnes**. One
twenty-metre-per-second difference in local airspeed, top versus bottom, is the entire
reason an airliner stays in the sky.

### The tidy version: pressure coefficient

Rearranging Bernoulli gives a form that removes the units and lets any wing be compared
with any other:

> **Cp = 1 − (v ⁄ V)²**

where **V** is the aircraft's speed and **v** is the local air speed at a point on the
surface.

- Air moving **faster** than the aircraft → Cp is **negative** → suction.
- Air moving **slower** → Cp is **positive** → push.
- Air **stopped dead** → Cp = **1**, the highest pressure anywhere on the aircraft.

In the example above, the top of the wing reads Cp = 1 − 1.2² = **−0.44** and the bottom
reads Cp = 1 − 0.9² = **+0.19**.

---

## 3. The stagnation point

Air arriving at the leading edge has to choose: over the top, or under the bottom. Exactly
on the dividing line there is one point where the air does neither — it comes to a complete
stop against the surface. That is the **stagnation point**, and by the rule above it carries
the maximum pressure on the whole aircraft: the free-stream pressure plus the full dynamic
pressure, Cp = 1.

The stagnation point is not fixed. At zero angle of attack it sits almost exactly on the
leading edge. **As the angle of attack increases, it slides backwards and downwards onto the
lower surface.** That forces the air going over the top to whip around the leading edge
through a tighter turn, which accelerates it hard and produces the sharp **suction peak**
just behind the nose of the airfoil. More angle of attack, more suction peak, more lift —
and, eventually, a peak so severe that the air cannot stay attached behind it, which is the
stall.

---

## 4. How the pressure pattern makes lift

Plot the pressure along the surface and a consistent picture appears on every airfoil:

- A strong **suction peak** on the upper surface, a short distance behind the leading edge,
  where the air is moving fastest.
- Behind the peak, the upper-surface pressure climbs steadily back towards normal as the
  air slows down over the rear of the wing. This is called **pressure recovery**.
- A milder region of raised pressure along the lower surface.
- Front and back meeting again at the trailing edge, where the flows rejoin.

**Lift is the sum of all of that pressure acting over the whole surface.** The important
and surprising fact is the split: typically around **two thirds of the lift comes from
suction on the upper surface**, not from pressure pushing up underneath. A wing does not so
much ride on the air below it as hang from the low pressure above it.

Camber raises the whole upper-surface suction curve, which is why a cambered wing makes
lift at zero angle of attack while a symmetrical one makes none.

---

## 5. Where the air goes afterwards: wake and vortices

**The wake** is the trail of disturbed, slowed air left behind the aircraft. Every surface
leaves one, because air that has rubbed along a skin has lost some of its speed. A
well-streamlined body leaves a thin wake; a blunt one leaves a wide, turbulent wake. The
size of the wake is a direct measure of how much energy the body took out of the air — which
is another way of saying how much drag it had.

**A vortex** is air rotating about an axis. The important one is the **wingtip vortex**. The
wing has higher pressure below it and lower pressure above it, and at the tip there is
nothing stopping the two from meeting. Air spills around the tip from the high-pressure side
to the low-pressure side, and because the aircraft is moving forward at the same time, the
result is a tightly wound corkscrew of air trailing from each wingtip.

These vortices are not a defect in the wing. **They are the unavoidable consequence of a
wing of finite length making lift**, and the energy spinning in them has to come from the
engines.

---

## 6. The kinds of drag

### 6.1 Induced drag — the price of making lift

The trailing vortices pull air downward behind and around the wing. This **downwash** tilts
the airflow the wing actually experiences slightly downward. Lift acts at right angles to
the local airflow, so if that airflow is tilted down, the lift force is tilted *backwards*.
The backwards component is **induced drag**.

> **Induced drag = Lift² ⁄ (q × π × b² × e)**

- **b** is the **wingspan** — tip to tip.
- **e** is the **span efficiency**, a number up to 1.0 describing how evenly the lifting
  work is shared along the span. Spreading the load in a smooth elliptical pattern gives the
  theoretical best.

Three facts follow immediately, and all three shape real aircraft:

1. **Wing area does not appear. Span does, and it is squared.** Doubling the span for the
   same lift quarters the induced drag. This is why efficient aircraft have long, slender
   wings — and why gliders have extraordinarily long ones.
2. **It grows with the square of the lift**, so a heavy aircraft pays far more than a light
   one.
3. **It falls as speed rises**, because q is in the denominator. Induced drag is the
   dominant drag when slow and heavy — at take-off and climb — and a smaller but far from
   negligible share in cruise.

### 6.2 Parasite drag — the price of being there

Everything that is not caused by lift. It has three sources.

**Skin friction.** Air does not slide freely over a surface — the molecules touching the
skin are brought to a complete stop. Just above them, air moves a little faster, and a
little faster again, until a short distance out it is moving at full speed. That thin
sheared layer is the **boundary layer**, and dragging it along costs force. The cost is
proportional to **wetted area**.

**Wetted area** is the total surface the air actually touches: every square metre of
fuselage, wing (top *and* bottom), tail, fins, pylons and engine nacelles. Not the plan
outline — the real skin. A typical airliner's wetted area is around six times its wing
reference area. On a modern airliner the wing — counting both surfaces — and the fuselage
each account for roughly a third of the skin-friction cost, with the tail surfaces and the
engine nacelles making up most of the rest. Reducing wetted area for the same number of seats is one of the most direct fuel savings
available, which is why fuselages are circular tubes (the least skin for the most volume)
and why twin-engine aircraft beat four-engine aircraft on fuel.

**Form drag.** This is the part that depends on *shape*, and it comes straight back to
Bernoulli. Air flowing over the front of a body speeds up, so its pressure falls. Towards
the rear the body narrows, the air must slow down again, and **the pressure must rise back
up**. The boundary layer, already slowed by friction, now has to push forward *against* a
rising pressure. If the shape narrows gently, it manages. If the shape narrows abruptly — a
blunt rear end, a sharp corner, a thick wing — the boundary layer runs out of energy, stops
and **separates**: it lifts off the surface, leaving a wide pocket of slow, swirling, low
pressure air behind the body.

That separated pocket never recovers its pressure. So the body has high pressure pushing on
its front and low pressure failing to push back on its rear, and the difference is a net
backward force. **A rising pressure is what creates separation, and separation is what
creates pressure drag.** It is the reason a streamlined teardrop can have a tenth the drag
of a flat plate of the same frontal size.

**Interference drag.** Where two parts join — wing to fuselage, pylon to wing — the boundary
layers from both merge into one thicker, weaker layer that separates more easily, and the
corner between them carries its own loss. The total is more than the two parts would cost
separately. This is why junctions are blended with **fillets** and why an engine hung under
a wing costs more than its own surface would suggest.

### 6.3 Wave drag — the price of speed

Air is compressible. Even when the aircraft itself is comfortably below the speed of sound,
the air accelerating over the top of the wing is moving faster than the aircraft — by the
same mechanism that produces the suction peak. At a cruise Mach of around 0.8, that local
flow can reach the speed of sound.

When supersonic flow has to slow back down to subsonic, it does so through a **shock wave**:
a near-instantaneous jump in pressure, density and temperature. A shock is a one-way energy
loss, and worse, the sudden pressure jump across it is an extreme version of the rising
pressure described above — strong enough to separate the boundary layer behind it.

The speed at which this starts costing real drag is the **drag-divergence Mach number**. It
depends on three things:

- **Thickness** — a thicker wing accelerates the air more, so it reaches sonic speed sooner.
- **Sweep** — angling the wing backwards means the section only "feels" the component of the
  airflow across it, which is slower than the aircraft's true speed. Sweep is why jets can
  cruise at Mach 0.8 at all.
- **Lift** — more lift means a stronger suction peak means faster local air.

Past drag divergence the penalty is brutal: drag rises roughly as the **fourth power** of
how far past you are. A little past costs little. Twice as far past costs sixteen times as
much.

---

## 7. Supercritical wings

This is the single most important aerodynamic advance in airliner history, and it is a
direct application of everything above.

The old approach to going fast was to make the wing thin and sweep it hard, so the air never
reached sonic speed. Both cost dearly: thin wings are heavy to build strong and hold little
fuel, and sweep adds structural weight and makes low-speed handling worse.

The **supercritical** airfoil, developed by Richard Whitcomb at NASA in the 1960s, takes the
opposite approach: **let the flow go supersonic over the wing, but shape the wing so that it
comes back down gently.** Three changes do it:

1. **A flattened upper surface.** Less curvature on top means the air accelerates less and
   then holds a roughly constant speed across most of the chord, instead of rushing to a
   sharp peak. The supersonic region is still there — it is just weak and spread out, so the
   shock that ends it is weak too, and much less likely to separate the boundary layer.
2. **Aft camber, or "rear loading".** Flattening the top gives away lift, so it is recovered
   at the back: the rear underside is strongly curved upward, turning the air downward over
   the last third of the chord and generating lift there instead.
3. **A blunter, rounder leading edge**, which handles a range of angles of attack more
   gracefully.

**What it buys** is a choice, and this is the part that matters for fuel:

- *Keep the same thickness* and the wing can fly noticeably faster before drag divergence.
- Or — and this is what manufacturers actually chose — **keep the same speed and make the
  wing thicker**. A thicker wing is deeper, so it is stronger for its weight, needs less
  structure, holds more fuel, and above all can be made **longer** for the same structural
  penalty.

And a longer wing, from §6.1, means less induced drag. **The supercritical section's biggest
contribution to fuel efficiency is indirect: it paid for the span.** Every long, slender,
modern airliner wing exists because the section underneath it made that span affordable.

---

## 8. The optimum point between the drags

The two main drags pull in opposite directions with speed:

- **Induced drag falls** as speed rises — it goes as 1/V².
- **Parasite drag rises** as speed rises — it goes as V².

Add them and the total drag curve is U-shaped. There is one speed where the total is at its
minimum, and it has a beautifully simple condition:

> **Total drag is at its minimum when induced drag exactly equals parasite drag.**

At that speed the aircraft achieves its best possible lift-to-drag ratio. Fly slower and the
induced drag climbs; fly faster and the parasite drag climbs. Both cost fuel.

For a jet, though, maximum *range* is not at minimum drag. Range depends on distance covered
per kilogram of fuel, so it rewards speed as well as efficiency, and the best-range speed
works out about 32% faster than the minimum-drag speed — the point where **parasite drag is
three times induced drag**. Faster still, and wave drag begins, which sets a hard ceiling no
amount of extra thrust can buy past economically.

So a cruising airliner is sitting at a compromise between three curves: fast enough that the
flight is short and the wings are not fighting induced drag, slow enough to stay below the
wave-drag cliff.

The whole design problem can be compressed into one elegant result. Combining the two drags
gives:

> **Best lift-to-drag ratio ∝ √( span² ⁄ wetted area )**

That ratio — span squared over wetted area — is called the **wetted aspect ratio**, and it
very nearly predicts an airliner's efficiency on its own. It says the entire game is: **make
the span long, and make the skin small.** Everything in modern airliner design is one of
those two things, or the structural technology that made one of them affordable.

---

## 9. Seventy years of technology, and what it did to fuel per seat

Fuel per seat is the honest measure of efficiency, because a bigger aircraft burning more
fuel may still be doing far better per person. It depends on four things:

> **fuel per seat ∝ ( weight × engine thirst ) ⁄ ( lift-to-drag × seats )**

Every advance since 1949 has pushed on one of those four.

**Engines — by far the largest single contribution.** The first jet airliners used pure
turbojets, which throw a small amount of air backwards extremely fast. That is an
inefficient way to produce thrust. The **turbofan** puts a large fan at the front and sends
most of its air *around* the core rather than through it, moving a much larger mass of air
much more gently. The ratio of bypass air to core air went from essentially zero on the
first jets, to about 5:1 on the 747 generation, to 9:1 and beyond on today's engines. Fuel
burned per unit of thrust roughly halved.

**Supercritical wings (§7)** — thicker, longer, more efficient wings for the same cruise
speed, from the 1970s onward.

**Wingtip devices.** Fences, blended winglets, sharklets and raked tips all attack the
wingtip vortex, making the tip behave as though the wing were longer than it physically is.
They buy span efficiency without the airport-gate and structural penalties of real extra
span.

**Composite materials.** Carbon fibre wings and fuselages are lighter and stiffer than
aluminium for the same strength. Lighter means less lift needed, which means less induced
drag, which means less fuel — and stiffer means a longer, more slender wing is structurally
possible. The newest widebodies have wings far more slender than anything from the 1960s.

**Fly-by-wire and relaxed stability.** Computers can hold an aircraft steady that is less
naturally stable than a pilot could manage alone. A less stable aircraft needs a smaller
tail, and a smaller tail is less wetted area and less trim drag.

**Aerodynamic cleanup.** Flush riveting, sealed panel joints, carefully shaped
wing-fuselage fillets and fairings. A 1949 airframe was covered in protruding rivet heads
and gaps; a modern one is close to smooth. These are small individually and large together.

**Cabin layout.** Widening the fuselage cross-section and the seating arrangement increases
the number of seats sharing the same wetted area — a pure gain in fuel *per seat* with no
aerodynamic change at all.

Compounded over seventy years, these take a seat flown in a first-generation jet airliner
down to roughly **one sixth** of its original fuel cost.

---

## 10. Where all of this appears in the simulator

| Theory | What you can see |
|---|---|
| Pressure coefficient, Cp = 1 − (v/V)² | The aircraft's skin is coloured by surface pressure — blue for suction, red for push |
| The stagnation point | The red high-pressure spot on the nose and leading edges, which moves under the leading edge as the angle of attack rises |
| The suction peak and pressure recovery | The strong blue band just behind the wing's leading edge, fading towards the trailing edge |
| Lift mostly comes from upper-surface suction | Compare the colours on the top and bottom surfaces of the same wing |
| Angle of attack | Each aircraft is set to the angle it actually needs to hold its own cruise weight up, and that angle is reported |
| Chord, camber and airfoil family | Selectable wing properties; changing the section family changes the speed at which wave drag begins |
| Wake | The disturbed, slowed air trailing behind the aircraft in the flow slice and the smoke trails |
| Wingtip vortices | The two corkscrews rolling off the wingtips, visible from behind |
| Span and span efficiency | Reported per aircraft; wingtip devices change it |
| Wetted area | Measured for each aircraft and reported, with the drag broken down by which part of the plane produced it |
| The three drags | Shown separately — induced, parasite and wave — so the balance between them is visible |
| Interference at junctions | Engine pods carry the largest penalty, and the breakdown shows it |
| Supercritical sections | Changing the airfoil family moves the drag-divergence Mach number the analysis reports |
| Fuel per seat | The chart the whole project is built around: every airliner from 1949 to today, plotted against the year it first flew |

---

## In one paragraph

Air speeding up loses pressure and air slowing down gains it. A wing is shaped so the air
over the top goes faster than the air underneath, and the resulting pressure difference —
mostly suction from above — is lift. Making lift with a wing of finite length leaves
spinning air behind the tips, and that costs induced drag, which falls with span. Simply
having surfaces in the airflow costs parasite drag, which rises with wetted area and with
any shape that forces the pressure to rise too steeply. Going fast enough to put sonic flow
over the wing costs wave drag, which supercritical sections delay — and whose delay was
spent on longer, thicker, more efficient wings. Balancing those three is the design
problem, and seventy years of balancing them better — together with engines that got
dramatically less thirsty — is why a seat today flies on a fraction of the fuel it once did.
