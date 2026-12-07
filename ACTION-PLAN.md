# Action plan

How the wind tunnel was built, step by step, and everything that had to be redone.

**The goal** — an interactive 3-D wind tunnel on a web page, containing 21 real
airliners from 1949 to today, built to answer one question:

> How can better aerodynamics and engineering make passenger planes burn less fuel,
> without carrying fewer people or making the flight less safe or less comfortable?

---

## Ground rules

These five rules were agreed before any code was written. They settled most of the
arguments later on, so they come first.

| # | Rule | What it meant in practice |
|---|---|---|
| 1 | Being correct matters more than looking good | Several good-looking results were thrown away for being wrong |
| 2 | Everything on screen comes from one calculation | The moving traces, the coloured plane, the swirls and the fuel numbers all read from the same source, so they can never disagree |
| 3 | A web browser is too slow for a full simulation, so use a simpler method — and say so | Every shortcut is written down, and no claim is made that the method cannot support |
| 4 | Test the result at the end of every stage | Seven separate checking programs were written; a stage was not finished until it was measured |
| 5 | Save the work in small pieces | 56 saved versions, each small enough to review |

---

## The plan at a glance

| # | Stage | Dates | What it had to do | Status |
|---|---|---|---|---|
| 1 | The planes and the viewer | 17 Sep | Build 21 airliners from a list of measurements; let you spin them around | Done |
| 2 | The tunnel and its fans | 17–18 Sep | A see-through tunnel, two fans, and a speed slider | Done |
| 3 | Making the air move | 18 Sep | Calculate how air flows around the plane | Done |
| 4 | Moving traces in the air | 18 Sep | Thousands of specks that follow the airflow | Done |
| 5 | Pressure on the skin | 4 Oct | Colour the plane by where air pushes and pulls | Done |
| 6 | Swirls and the trail behind | 11 Oct | The spinning air that comes off the wingtips | Done |
| 8 | Fuel efficiency figures | 25–26 Oct | Work out each plane's drag and fuel use, and chart it | Done |
| 7 | Speed and quality settings | 26 Oct | One control to make it run on a slower computer | Done |
| 9 | Publishing it | 28–29 Oct | Put it online and write it up for a newcomer | Done |

**One change to the plan.** Stage 7 was deliberately skipped and built *after* stage 8,
not by accident. Stage 7 lets you turn the detail down, and that changes the shape of
the plane the computer is working with. Stage 8's fuel numbers had to be proved
*independent* of that detail setting first — otherwise turning the quality down would
quietly change the answers. That turned out to be exactly right: when stage 7 was built,
it immediately uncovered that very problem (mistake 23).

---

## What each stage involved

### Stage 1 — The planes and the viewer

| | |
|---|---|
| **What it had to do** | Build 21 aircraft, 1949 to 2016, from nothing but a list of numbers. Each within half a metre of the real plane's wingspan. No holes or inside-out surfaces |
| **What we did** | Wrote down each plane's measurements → shaped the body → added wings and tail → added engines → painted on the airline colours → built the picker list and the spin-and-zoom viewer |
| **How we checked it** | A program that takes photographs of every plane automatically from fixed angles, and tests that every surface is solid and facing the right way |
| **What went wrong** | Mistakes 1–5: wrong engine count, oversized wingtips, upside-down paintwork, a seam in the texture, and left–right features that were mirrored wrongly |

### Stage 2 — The tunnel and its fans

| | |
|---|---|
| **What it had to do** | A see-through tunnel sized to fit each plane, with a fan at each end turning opposite ways, and a speed slider from 0 to 1300 km/h |
| **What we did** | Made the tunnel walls clear but still visible → added support rings and a honeycomb grid that straightens the air → shaped and twisted the fan blades → built the speed slider → added real air data for different altitudes |
| **How we checked it** | Compared the air calculations against published figures for sea level and for cruising height. Checked the blades could never overlap each other |
| **What went wrong** | Mistakes 6 and 7: the fans looked like they were spinning backwards, and the tunnel was too short |

### Stage 3 — Making the air move

| | |
|---|---|
| **What it had to do** | Work out the speed of the air everywhere around the plane, and update it many times a second |
| **What we did** | Split the tunnel into a grid of small boxes → worked out a 3-D map of where the plane is solid → calculated how air carries itself along → corrected the result so air is neither created nor destroyed → added a sliding window you can drag through the tunnel to see inside the air |
| **How we checked it** | A program that measures the air itself: it must be still at the nose, speed up over the thickest part, be slower in the trail behind, and the totals must balance |
| **What went wrong** | Mistakes 8, 9 and 10 — all three invisible on screen, all three found only by measuring |

### Stage 4 — Moving traces in the air

| | |
|---|---|
| **What it had to do** | Up to 16,000 specks of "smoke" released into the tunnel, following the real airflow, leaving trails behind them |
| **What we did** | Spread the starting points evenly across the tunnel opening → moved each speck a little each frame → made the steps small enough that a trail bends around the wing instead of cutting through it → drew the trails |
| **How we checked it** | A program with 9 checks: specks move at the speed of the air around them, go faster when the tunnel does, never end up inside the plane, and never fly off to nonsense positions |
| **What went wrong** | Mistake 11, and mistake 26 — which hid for weeks and was only reported much later by someone watching the finished tunnel |

### Stage 5 — Pressure on the skin

| | |
|---|---|
| **What it had to do** | Colour the plane's surface by where the air pushes hardest and where it pulls. Accurate enough to compare against real wind tunnel measurements |
| **What we did** | Built a second, much faster calculation that works out forces directly from the plane's shape rather than from the grid → made one version for wing slices, one for the body and engines → joined them together → painted the result onto the plane |
| **How we checked it** | Against a wing shape that is probably the most measured object in aviation history. Our answer: strongest suction at 11.6% of the way back from the front edge. The published measurement: about 12% |
| **What went wrong** | Mistakes 12 and 13: the answer changed depending on how finely we measured, and the engine exhaust claimed to know a pressure it could not know |

### Stage 6 — Swirls and the trail behind

| | |
|---|---|
| **What it had to do** | Show the spinning air that rolls off the wingtips — the thing that actually causes a large part of the fuel cost of lift |
| **What we did** | Added a correction that stops the swirls blurring away as the calculation runs → worked out how much spin comes off each part of the wing → wound it into one swirl per wingtip → fed that back into the air → added a cross-section view so you can actually see the two swirls |
| **How we checked it** | A program that tests the trail is symmetrical, pushes air down between the wingtips and up outside them, is as strong as the wing says it should be, and never appears *in front of* the plane |
| **What went wrong** | Mistakes 14, 15, 16 and 17 |

### Stage 8 — Fuel efficiency figures

| | |
|---|---|
| **What it had to do** | Work out each plane's drag and turn it into fuel used per passenger. Every number labelled with where it came from: calculated here, worked out from published research, or looked up |
| **What we did** | Added the published formulas for friction drag → measured each plane's actual surface area from its own 3-D shape → worked out the conditions at cruising height → **balanced each plane so it flies level** → calculated all 21 ahead of time → built the results panel and the chart |
| **How we checked it** | A program with 17 checks on the chart alone — that every dot sits where its number says, that the scale covers the data, that every figure carries its label. Our fuel figures are on average **7.4% away** from published figures for the same planes |
| **What went wrong** | Mistakes 18, 19, 20, 21 and 22 — the five biggest of the project |

### Stage 7 — Speed and quality settings

| | |
|---|---|
| **What it had to do** | One control — Low, Balanced, High — that changes how hard the computer has to work. **It must never change any number the app reports.** It should notice a struggling computer and turn itself down, but never turn itself up |
| **What we did** | Gathered every quality setting into one place → built a speed checker that watches the real frame rate → made the fuel calculations immune to the detail setting → added the control and the explanation |
| **How we checked it** | A program with 8 checks, including the important one: **the fuel and drag figures are identical on all three settings** |
| **What went wrong** | Mistakes 23 and 24 |

### Stage 9 — Publishing it

| | |
|---|---|
| **What it had to do** | Get it online, working, and explained well enough for someone who has never studied this |
| **What we did** | Ran every check one last time → combined 35 saved versions into the published copy → found and fixed why publishing had never worked → wrote a plain-language dictionary of every term → made it printable |
| **How we checked it** | All checks passed on a clean, separate computer. The website published successfully — the first time it had ever worked, after 19 failed attempts over two months |
| **What went wrong** | Mistakes 25, and 27 to 30 |

---

## Everything that went wrong

All 35 are listed. They are grouped by **how they were caught**, because that turned out
to be the most useful lesson of the whole project.

### Caught only by measuring — never visible on screen

These are the dangerous ones. Every single one produced a picture that looked completely
convincing.

| # | Stage | What was wrong | Why nobody could see it | How it was fixed |
|---|---|---|---|---|
| 6 | 2 | The fans seemed to spin backwards, or not at all, at certain speeds | The same reason wagon wheels spin backwards in old films: the screen cannot update fast enough to keep up with the blades | Blurred the blades across the distance they travel; cut 11 blades to 7 |
| 8 | 3 | The air lost a quarter of its speed before it even reached the plane | The edges of the tunnel were accidentally treated as solid walls, so the air was slamming into them | Fixed how the edges are handled |
| 9 | 3 | Nowhere in the tunnel did air move faster than the wind speed — which is impossible around any real object | The calculation was being wiped clean and restarted every single frame, so it never had time to settle | Carry the result forward between frames instead |
| 12 | 5 | The pressure answer changed depending on how finely we measured | It looked settled; it was not | Fixed the measurement to be independent of that |
| 18 | 8 | A key efficiency number drifted every time we made the calculation more accurate — the opposite of what should happen | It passed every simple test. Only real aircraft shapes showed the problem. **Five separate explanations were tested and ruled out before the real one was found** | Replaced how the trailing air is represented. The test case now settles properly instead of drifting |
| 19 | 8 | The A350 scored 0.733 for wing efficiency; the 787, which has an almost identical wing, scored 0.938 | Testing the A350's *wing on its own* gave 0.912 — so the wing was never the problem. It was the tail | **The planes were never being balanced in flight.** Now each one is tilted *and* its tail adjusted until it flies level, like a real aircraft |
| 20 | 8 | After fixing 19, all 20 planes suddenly looked *better* than their real-world figures | Two mistakes had been cancelling each other out. Removing one exposed the other | Added two kinds of drag that had been missing entirely. Average error dropped from 12.8% to **7.4%** |
| 24 | 7 | The speed checker reported 37 frames per second on a page managing 0.2 | Three separate faults, each of which looked like sensible filtering of noise | It was reading the wrong clock; it was *throwing away* slow frames and keeping only fast ones; and it was using an average that ignores pauses. All three fixed |
| 26 | 4 | The smoke traces arrived in dense sheets, then nothing, then another sheet | Every speck was given the same lifespan, so they all restarted at the same moment — forever | Give each speck its own lifespan. Bunching dropped from 3.8× to 1.3× |

### Caught because a number changed when it should not have

This was the single most repeated fault in the project: a setting that is supposed to
affect only *how the picture looks* was quietly changing *the answers*.

| # | Stage | What was wrong | How it was fixed |
|---|---|---|---|
| 21 | 8 | The engines were credited with three-quarters of the entire plane's drag | A formula was being used far outside the range it was built for. Swapped for the right one |
| 22 | 8 | A 737 MAX scored 16.9 on high detail and 14.6 on low — the same plane | The calculation was inheriting the *picture quality* setting. Fixed to one value always |
| 23 | 7 | The 787 showed 1.6% more surface area, and 1.6% worse efficiency, on high detail | Surface area was measured from the display model. Now always measured from one fixed version |
| 31 | 8 | A calculation setting grew large enough to lift a 777's wingtip above its own wing root — which is physically impossible | Tied the setting to the plane's size instead |

### Caught by someone just using the finished thing

| # | Stage | What was reported | What it turned out to be |
|---|---|---|---|
| 10 | 3 | "The air looks identical with the fans stopped and at full speed" | Half intended, half a genuine bug — a conversion step had never been connected |
| 17 | 6 | "Undo that feature, it wasn't what I expected" | Not a bug. The feature was removed |
| 28 | 9 | "Two colour scales show at once; one should be hidden" | **I disagreed and explained why** — the second scale belongs to the smoke traces, which are still on screen. But checking it found a real fault next door: a label naming something that was switched off |
| 29 | 9 | Controls still worked while the thing they control was hidden | Correct. They are now greyed out |
| 30 | 9 | "The first few seconds don't match the wind speed" | Correct observation of a deliberate choice — the air needs a moment to fill the tunnel before the speed means anything. Now it says so on screen instead of leaving you to wonder |
| — | 4 | "Are the smoke traces uneven? They look spiral" | **Not a fault.** The spacing is even to within 13%. The spirals are the same optical effect you see in a sunflower head — they appear *because* the spacing is as even as it can possibly be |

### My own mistakes, not the program's

| # | What I did wrong | The lesson |
|---|---|---|
| 25 | Wrote a test that failed when the computer was busy, even though nothing was wrong | A test whose result depends on how busy the machine is tells you nothing |
| 27 | For weeks, the checking programs were examining a **completely blank page** and reporting success | One wrong setting meant the published version never actually loaded. Found only because an unrelated feature refused to appear |
| 32 | Hid a command's error signal, and saved three failing tests without noticing | Never hide an error signal |
| 33 | Wrote in a saved note that a fix had worked, when it had not been measured | Do not claim a fix you have not checked. Corrected afterwards |
| 34 | A careless text replacement turned one source file into 885,000 lines | Recovered from the saved history. Rewritten to check it is replacing exactly one thing |
| 35 | Reported a bug based on reading a screenshot; the actual data showed it was fine | Check the real values, not the pixels |

---

## What was built just to check the work

None of this is part of the product. It is the reason most of the mistakes above were
findable at all.

| What | How much | What it does |
|---|---|---|
| Automatic tests | **333**, in 23 files | Checks the physics against results that were proven by hand, long before computers existed |
| Checking programs | **7** | Open the real website automatically and *measure* it, rather than taking a screenshot and hoping |
| A staleness guard | 1 | Recalculates all 21 planes every single test run, and fails if any saved figure has drifted by more than half a percent |
| Automatic publishing | 2 | Tests and publishes the website on every change |

---

## What is still not right

Stated plainly rather than quietly fixed.

| What | Why it has been left |
|---|---|
| 1950s planes score 12–24% better than they really were | Old aircraft were covered in rivets and gaps that create drag. We do not model that. **We could add a fudge factor to make the chart look right — and deliberately have not, because that would be decorating the answer, not measuring it** |
| One modern plane, the A340, is 19% out | We do not know why yet. Honest unknown |
| The Comet needs an unusually large balancing force | Four times what the other planes need. Unexplained |
| The wing efficiency figure is accurate to about ±0.03 | Measured, not guessed |
| Concorde gets no fuel estimate at all | At twice the speed of sound our formulas return a drag 27 times the aircraft's own weight. Rather than print nonsense, we print nothing and say why |
| A backup mode for computers without the right graphics | Promised early on, then **withdrawn** rather than left as a promise we had not kept |

---

## What the finished thing shows

The chart at the end of the project answers the question it was built for.

A 1949 de Havilland Comet burned about **8.5 kg of fuel to carry one passenger 100 km**.
A 2016 Boeing 737 MAX burns about **1.3 kg** — roughly **six times less**.

The simulator lets you see where that came from: wings that grew longer and thinner,
wing shapes that let planes fly closer to the speed of sound without penalty, engines
that got far more efficient, and wingtip devices that recover some of the energy
otherwise thrown away in those swirls behind the wings.
