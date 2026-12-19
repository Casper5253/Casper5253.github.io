---
title: Jotarium
short: 'A task tracker that turns the work into a small adventure: quests, XP, a party, and a town that remembers.'
kind: independent
status: daily-use
period: Since November 2026
role: Set the product and the rules, directed the agent team that built it, and reviewed every change.
stack: [TypeScript, React, SQLite, Node.js, Playwright]
order: 1
home:
  chapter: refine
  note: Every change comes back through review, and the Needs you inbox is where I accept or send back the agents' work.
  stack: [jotarium-landing, jotarium-review, jotarium-bestiary, jotarium-summoning, jotarium-achievements]
links:
  - label: Jotarium.com
    url: https://jotarium.com
facts:
  - label: Version shipped
    value: 1.0.1
    source: jotarium.com version.json, 15 December 2026
  - label: First release
    value: 1.0.0 on 24 November 2026
    source: jotarium-website release commit c3cfa00
  - label: First update
    value: 1.0.1 on 15 December 2026
    source: jotarium-website release commit b9af2a0
  - label: Browser tests at the 1.0 cut
    value: 223 Playwright cases
    source: Jotarium 1.0 release checklist, 9 November 2026
artifacts: [jotarium-landing, jotarium-review, jotarium-bestiary, jotarium-summoning, jotarium-achievements]
---

## The problem

I wanted one place for my own work that did not feel like a chore. Most task trackers are either a rigid board or a game bolted onto a list. I wanted the discipline of a real project tool and the pull of a small game, without an account, a cloud, or a second job to keep up with.

## My role

I set the product direction, the design and the rules of the game layer, and directed a team of AI coding agents that wrote most of the code. Every change came back through review, and an agent had to say what I should look at and prove it had run it before I accepted the work.

## How it works

- **The work comes first.** Projects, tasks and ideas live on a normal board, and the Review inbox brings me only what needs a decision.
- **Finished work pays.** Completing a task turns into XP and gold, which feed levels, a party of pets, and the town around them.
- **The game is the reward layer, not a second job.** The bestiary, wardrobe, market and summoning shrine grow from work I was already doing.
- **Local by design.** One local save file, no cloud account and no telemetry. The whole app runs on my own computer.
- **Agents use the same rules.** The MCP server and tokens let agents work the board, with the same review contract I use myself.

## Result

Jotarium 1.0 shipped on 24 November 2026 as a free desktop app for Windows and Mac. The release has a hash-pinned pipeline for both platforms and an install proof that ran before the cut. At the 1.0 cut the browser suite held 223 Playwright cases. The first update, 1.0.1, arrived on 15 December 2026 with reworked Tasks, Needs you and Notice Board screens, faster accepting, and saves that carry over. The product site carries the download, a getting-started guide, release notes and an FAQ.

## What I learned

A game layer only works when the work stays the point. The part that made a team of agents safe to use was not the model choice; it was the review contract: a card that says what to look at, with proof that the thing was actually run.