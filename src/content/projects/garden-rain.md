---
title: Garden rain
short: 'A free, phone-first Singapore rain page: the chance of rain in your part of the city for the next two hours.'
kind: independent
status: prototype
period: November to December 2026
role: Set the product and the method, and directed the agents that built the ingest, the map and the tests.
stack: [Python, HTML, JavaScript, pytest]
order: 12
home:
  chapter: build
  note: A 15-minute ingest job and a static page that turns a public weather feed into a local, phone-first forecast.
facts:
  - label: NEA forecast areas on the map
    value: '47'
    source: sg-rain README
  - label: Forecast refresh
    value: every 15 minutes
    source: sg-rain README
  - label: Forecast horizon
    value: the next 2 hours
    source: sg-rain README
  - label: Runtime
    value: Python 3.11, standard library only
    source: sg-rain README
  - label: Tests passing at the current cut
    value: 272 passed
    source: sg-rain pytest run, 13 December 2026
artifacts: [gardenrain-desktop, gardenrain-phone]
---

## The problem

Singapore rain is local and fast. A forecast for the island is not the same as a forecast for the few kilometres around you, and by the time a general weather page loads on a phone, the answer is often already stale. I wanted one page that answers a narrow question: will it rain here in the next two hours?

## My role

I set the product and the method, and directed the agents that built the ingest, the map and the tests. The calibration and the page were judged against playtests on a phone.

## How it works

- **One job, every 15 minutes.** A scheduled job fetches radar, two-hour forecasts and rainfall from data.gov.sg, scores the forecasts it froze earlier, and publishes a static site.
- **The map is the answer.** All 47 NEA forecast areas carry a calibrated chance of rain for the next two hours, with radar and a time slider for past and forecast frames.
- **Future frames show their uncertainty.** As lead time grows, the forecast band spreads and fades instead of sliding today's rain forward as sharp shapes. Every radar frame is kept in an append-only archive.
- **Standard library only.** The code needs Python 3.11 and no third-party runtime package, so there is no server to keep alive.
- **Local for now.** It runs on my own machine. There is no live link while the hosting decision stays open.

## Result

The current cut passes 272 tests. The page is built for a phone first, with a labeled build stamp, an honest stale state and a method page that explains the calibration.

## What I learned

"Chance of rain in your area" is a data problem before it is a design problem. The interface is only as good as the calibration behind it, and a stale forecast has to say that it is stale.