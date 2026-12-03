# The World Today: 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/c/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/naikkarier/makefun-news-image-20261203/rank.svg)](https://make.fun/c/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/naikkarier/makefun-news-image-20261203/reward.svg)](https://make.fun/c/news-image-20261203)

A one-image newspaper front page for the make.fun bounty "Sum up 3 December's world news in one image". The poster, rendered from `poster.html` to a 1024 by 1024 PNG, leads with the Russian drone blast that damaged the German embassy in Kyiv, then carries five more stories reported on Thursday 3 December 2026: November as the first month 2 degrees Celsius above pre-industrial levels in preliminary Copernicus data, India's upper house debating the 850-seat delimitation reform tied to 33 percent reservation for women, President Trump's demand for a 1.5 trillion dollar military budget, oil tankers burning after striking mines near the Strait of Hormuz as Brent crude climbed to 95.53 dollars a barrel, and Javokhir Sindarov holding his world chess championship lead over Gukesh after a drawn seventh game in Geneva.

## Run

`main.ts` copies `entry.png` to the output directory and reports any contest picture limit the file sits past:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How it is built

`poster.html` holds the full front page: masthead, six story panels with flat inline SVG illustrations, and a sources footer. It uses system fonts only and makes no network requests. The PNG in this repository is a headless Chromium render of that page at exactly 1024 by 1024 pixels.

## License

MIT. See LICENSE.
