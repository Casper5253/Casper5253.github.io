---
title: Living World
short: A town that lives without you. Make promises, take on debt, and watch your choices bend the story.
kind: independent
status: prototype
period: November to December 2026
role: Designed the simulation rules and the play loop, and directed the agents that built and tested it.
stack: [Python, HTML, JavaScript, pytest]
order: 11
home:
  chapter: refine
  note: A deterministic town plus a prose narrator, tuned through playtests until the town could not ignore the player.
facts:
  - label: Villagers and the simulated year
    value: 12 villagers over a 90-day year; you enter on day 10
    source: Living World README
  - label: Tests passing in the current build
    value: 243 passed, 14 skipped, 33 subtests
    source: Living World phase_0_2 test run, 6 December 2026
  - label: Story signatures reproduced in the audit
    value: '200'
    source: Living World reproducibility audit, 27 November 2026
artifacts: [livingworld-turn, livingworld-result, livingworld-give]
---

## The problem

Most town simulations are either a spreadsheet or a scripted story. I wanted a town that keeps moving without me, and prose that reads like a narrator rather than a log. The test is simple: if I close the page, the town should not stop.

## My role

I designed the simulation rules and the play loop, and directed the agents that built and tested it. The writing and the validator were shaped in playtests, not in the abstract.

## How it works

- **A year without you.** Twelve villagers live a 90-day year in Thornwick. Plans, obligations, debts, hunger, scarcity, wolves and story arcs move on their own.
- **You arrive on day 10.** You act through a local web page, and the town reacts to what you did, not only to what you said.
- **Deterministic underneath.** The simulation is reproducible from a seed. A narrator writes each branch as prose, and a validator rejects scores, out-of-order days, unlogged feelings and other slips.
- **No graph retrieval in this build.** It is a deterministic simulator plus a prose narrator. I am not claiming a retrieval system that is not there.

## Result

The current build passes 243 tests and skips 14, and a reproducibility audit reproduced 200 story signatures. It runs locally, from `phase_0_2/play.cmd`, with no public link yet.

## What I learned

The town has to be able to ignore you, or every scene becomes about the player. The narrator is a presentation layer, and the validator is what keeps it honest.