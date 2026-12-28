# Parabolic Mirror Ray Bench

Trace synthetic rays on a parabola and inspect how the focus changes with the reflector width and depth.

[Open the browser app](https://surfingcoder.com/apps/parabolic-mirror-ray-bench/)

![Browser capture of the working app](docs/demo.webp)

Adjust the rim width and depth to compare broad and deep parabolic reflectors. The axes share a unit scale. The gold marker shows the focus of synthetic parallel rays. The focal guide shows the focus's distance above the vertex.

## Run locally

Adjust **Incident ray tilt** to compare a parallel bundle aimed off-axis with the on-axis focal distance. The reference marker stays fixed while the reflected bundle spreads.

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.

## Explore On-axis focal distance

Keep the rim width fixed. Doubling the depth halves the on-axis focal distance. Choose a row below the workspace to apply its setting to the main diagram. The chart samples Mirror depth while holding other settings fixed. The current value appears above the bars even between sampled rows. A dash indicates an unavailable result.

![Interactive parameter study](docs/study.webp)
