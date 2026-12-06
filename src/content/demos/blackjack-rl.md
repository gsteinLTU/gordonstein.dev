---
title: Blackjack RL
order: 2
technologies: TypeScript, CSS, Tabular Q-Learning
link: demos/blackjack-rl
linkText: Try It
---

A reinforcement learning demo learning a blackjack strategy. Q-Learning is a model-free approach (so it has no concept of how the game works at the start), but within a few thousand rounds it should have learned to always hit when under 10, not to hit on a 19 or 20, and be more likely to hit when it has an ace.
