---
title: WealthOps
short: 'An agent that answers wealth-management questions with citations to the MAS rulebook, and refuses when unsure.'
kind: independent
status: prototype
period: October to November 2026
role: Set the scope and the safety rules, and directed the agents that built the policy graph and the console.
stack: [Python, FastAPI, LangGraph, SQLite, pytest]
order: 2
home:
  chapter: refine
  note: 'A prototype shaped by hard rules: every answer stays inside its citations, and ambiguity is refused.'
facts:
  - label: Provisions in the policy graph
    value: 39 (33 from statutes, 6 from MAS)
    source: WealthOps policy graph, 21 November 2026
  - label: Evaluation cases passed, five runs each
    value: 31 of 31
    source: WealthOps evals v3, 12 November 2026
  - label: Tests passing
    value: '432'
    source: WealthOps test suite, 21 November 2026
artifacts: [wealthops-ask, wealthops-dashboard]
---

## The problem

Wealth-management rules are spread across acts, notices and regulations, and the version in force depends on the date. A fluent answer is worse than useless if it cannot name the provision it came from. I wanted an agent that walks the rulebook, answers with citations, and says no when the question is ambiguous.

## My role

I set the scope and the safety rules, and directed the agents that built the policy graph, the console and the tests. The client book and every screenshot use seeded mock data.

## How it works

- **Every rule has a source.** The policy graph holds each provision with its title, its dates and a link to the official text. The wording of MAS documents stays on my own machine.
- **Intent binding.** A question has to resolve to one activity. Negated or mixed requests are refused with a fixed code instead of a guess.
- **Citations resolve.** Each answer is bound to the quoted provisions it used, and an unbound sentence is dropped.
- **Tenant isolation and key validation.** A write needs one explicit client proposal and a valid key. An empty digest refuses unless demo mode is on.

## Result

A working flagship prototype: 39 provisions in the graph, 31 of 31 evaluation cases passed, and 432 tests passing. The Ask MAS tab walks the policy graph and shows the sources beside a plain keyword search for comparison.

## What I learned

A citation is not enough; the answer has to stay inside the quotes. The hard part of a regulated agent is refusing well, and the refusal paths deserve as much design as the answers.