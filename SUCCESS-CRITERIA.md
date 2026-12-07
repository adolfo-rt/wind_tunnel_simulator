# Success criteria

Set by the project's ground rules **before any of the website was built**, so they test it
rather than describe it. ✅ **Met** · ⚠️ **Partly met** · ❌ **Not met**

| | Target set before development | What actually happened | |
|---|---|---|---|
| **Answering the question** | Show whether fuel per passenger improved from 1949 to today | All 21 planes charted: Comet 8.5 kg per passenger per 100 km, 737 MAX 1.3 kg | ✅ |
| | Compare large and small planes fairly | Measured per passenger, never per plane | ✅ |
| | Show *which* changes produced the gain | Wing shape, length, engines and wingtip devices each measurable separately | ✅ |
| | Keep passenger numbers in the comparison | Published seat counts divide every fuel figure | ✅ |
| | Account for comfort and safety too | **Not attempted.** Nothing models cabin noise, pressure, ride or structural strength | ❌ |
| **Being right** | One calculation behind everything on screen | Traces, colours, swirls and fuel figures all read the same solved air | ✅ |
| | Check against results proven before computers | Matched a classic wing's measured pressure, the least drag an ideal wing can have, and a textbook two-wing case | ✅ |
| | Land within about 10% of published figures | 7.4% average; modern aircraft within 1–2% | ✅ |
| | Be equally accurate in every era | 1950s planes score **12–24% too well** — their rivets and gaps are not modelled | ⚠️ |
| | Never tune a number to fit the chart | No correction factor added, though one line would close the gap above | ✅ |
| | State what is unexplained | One aircraft 19% out, marked not understood; main figure published as ±0.03 | ✅ |
| **Honest limits** | Say plainly what the method cannot do | Written beside the terms themselves, not hidden in a footnote | ✅ |
| | Give a figure for every aircraft | **Concorde excluded** — at twice the speed of sound the formulas return nonsense, so nothing is printed | ❌ |
| | Model stalling and airflow breaking away | **Not attempted.** Needs a calculation no browser can run | ❌ |
| **How it was built** | Test the result at the end of every stage | 333 automatic tests, plus 7 programs that measure the live site | ✅ |
| | Save work in small reviewable pieces | 53 saved versions | ✅ |
| | Run in a browser with nothing to install | Runs from a link | ✅ |
| | Run usably on a modest computer | Three quality settings; turns itself down automatically | ✅ |
| | Work without proper graphics support | **Withdrawn** — promised early, removed rather than left unkept | ❌ |
| | Be understandable to a newcomer | Plain-language dictionary of 58 terms | ✅ |

**15 met · 1 partly · 4 not met.** Two failures are deliberate boundaries: stalling and
supersonic flight need methods a browser cannot run, and were ruled out rather than faked.
One is a promise withdrawn once it proved far larger than the stage it was made in. The
fourth is the real gap — **comfort and safety were in the original question and are not
addressed at all**, so the project answers one half of it well and the other not at all.
