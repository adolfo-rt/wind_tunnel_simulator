# Action plan

**The goal** — an interactive 3-D wind tunnel on a web page, holding 21 real airliners
from 1949 to today, built to answer one question: *how can better aerodynamics and
engineering make passenger planes burn less fuel, without carrying fewer people or making
the flight less safe?*

**The rules, agreed before any code was written:** being correct matters more than looking
good; everything on screen comes from one calculation; a browser is too slow for a full
simulation, so use a simpler method and say so; test the result at the end of every stage;
save the work in small pieces.

| Stage | When | What it had to do | What we did | How we checked it | What went wrong and had to be redone |
|---|---|---|---|---|---|
| **1. The planes and the viewer** | 17 Sep | Build 21 real airliners from nothing but a list of measurements, and let you spin them around | Shaped each body, wing, tail and engine; painted on airline colours; built the picker list | A program that photographs every plane automatically from fixed angles, and checks no surface has holes or faces inwards | Wrong number of engines on one plane; wingtips far too big; paintwork applied upside-down |
| **2. The tunnel and its fans** | 17–18 Sep | A see-through tunnel sized to each plane, two fans, and a speed slider up to 1300 km/h | Made the walls clear but visible; added support rings and a grid that straightens the air; shaped and twisted the fan blades | Compared the air calculations against published figures for sea level and cruising height | The fans looked like they were spinning backwards — the same effect that makes wagon wheels spin backwards in old films. The tunnel was also too short |
| **3. Making the air move** | 18 Sep | Work out the speed of the air everywhere around the plane, many times a second | Split the tunnel into a grid of small boxes; worked out where the plane is solid; calculated how the air carries itself along | A program that *measures* the air: it must be still at the nose, speed up over the thickest part, and be slower in the trail behind | Air lost a quarter of its speed before it even reached the plane. Separately, nothing anywhere ever moved faster than the wind — impossible around any real object. **Neither was visible on screen** |
| **4. Moving traces in the air** | 18 Sep | Up to 16,000 specks of "smoke" following the real airflow and leaving trails | Spread the starting points evenly; moved each speck in steps small enough that trails bend around the wing instead of cutting through it | Nine checks: specks move at the speed of the air around them, go faster when the tunnel does, and never end up inside the plane | The specks arrived in dense sheets, then nothing, then another sheet — every speck had been given the same lifespan, so they all restarted together, forever |
| **5. Pressure on the skin** | 4 Oct | Colour the plane by where the air pushes hardest and where it pulls | Built a second, much faster calculation that works from the plane's shape directly rather than from the grid | Against a wing shape that is probably the most measured object in aviation history — ours strongest at 11.6% back from the front edge, published about 12% | The answer changed depending on how finely we measured it. It had looked settled |
| **6. Swirls behind the wings** | 11 Oct | Show the spinning air rolling off the wingtips — a large part of the fuel cost of flying | Stopped the swirls blurring away as the calculation ran; wound them into one swirl per wingtip; added a cross-section view to see them | A program checking the trail is symmetrical, pushes air down between the wingtips and up outside them, and never appears *in front of* the plane | The swirls were placed one step too far inboard, and the trail came out lopsided when the plane is perfectly symmetrical |
| **8. Fuel efficiency figures** | 25–26 Oct | Work out each plane's drag and turn it into fuel per passenger, with every number labelled by where it came from | Added published drag formulas; measured each plane's real surface area from its own 3-D shape; **balanced each plane so it flies level**; built the results panel and the chart | 17 checks on the chart alone. Our fuel figures are on average **7.4% away** from published figures for the same planes | The biggest problems of the project. The planes were **never being balanced in flight**, which wrecked the figures for modern aircraft. Two kinds of drag were missing entirely — hidden because a second mistake had been cancelling them out. And the engines were credited with three-quarters of each plane's total drag |
| **7. Speed and quality settings** | 26 Oct | One control — Low, Balanced, High — so it runs on a slower computer, which **must never change any number the app reports** | Gathered every quality setting into one place; built a checker that watches the real frame rate and turns the quality down if the computer is struggling | Eight checks, the important one being that the fuel and drag figures are **identical on all three settings** | Surface area, and therefore fuel use, changed with the picture-quality setting. The speed checker reported 37 frames a second on a page actually managing 0.2 |
| **9. Publishing it** | 28–29 Oct | Get it online and working, and explain it for someone who has never studied this | Ran every check one last time; combined 35 saved versions into the published copy; wrote a plain-language dictionary of every term | Every check passed on a clean, separate computer, and the site published successfully | Publishing had **never once worked** — 19 failed attempts over two months, caused by a single wrong setting. The same setting meant the checking programs had been examining a blank page and reporting success |

**One change to the plan.** Stage 7 was deliberately built *after* stage 8, not by
accident. Stage 7 lets you turn the detail down, which changes the shape the computer
works with — so stage 8's fuel figures had to be proved independent of that first. It was
the right call: building stage 7 immediately uncovered that very problem.

**What is still not right.** Planes from the 1950s score 12–24% better than they really
were, because old aircraft were covered in rivets and gaps that create drag we do not
model. We could add a fudge factor to make the chart look right, and deliberately have
not — that would be decorating the answer rather than measuring it. Concorde gets no
estimate at all, because at twice the speed of sound our formulas return nonsense, so we
print nothing and say why.

**The result.** A 1949 de Havilland Comet burned about **8.5 kg of fuel to carry one
passenger 100 km**. A 2016 Boeing 737 MAX burns about **1.3 kg** — roughly **six times
less**. The simulator shows where that came from: longer, thinner wings; wing shapes that
allow higher speeds without penalty; far more efficient engines; and wingtip devices that
recover some of the energy otherwise thrown away in those swirls.
