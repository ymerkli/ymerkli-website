---
author: Yannick Merkli
pubDatetime: 2026-08-17T09:00:00Z
title: "Hello, and a bit about me"
slug: about-me
featured: false
draft: false
tags:
  - meta
description: >
  A short introduction: five years of building AI evaluation tooling at LatticeFlow, a detour through adversarial robustness, and what I intend to write about here.
hideEditPost: true
---

A first post, mostly so this place isn't empty.

I'm Yannick, an ML engineer in Zurich. I work on AI evaluation, risk, and safety: figuring out what
a model actually does before someone puts it in front of customers.

I've been at [LatticeFlow AI](https://latticeflow.ai) since 2021, as employee #6. The first two years
were the computer-vision era of the company: object detection integration, model wrappers for SSD,
RetinaNet, Faster R-CNN and YOLO, and the unglamorous plumbing of a data platform (versioning,
incremental upload, incremental computation). Then a stretch of customer-facing debugging work, which
is where I learned the most. For an automotive client we pushed car segmentation accuracy up by 40%
and damage detection by 10%, not through a better architecture but by finding out which slices of
their data were quietly broken. I spent a lot of that period productionizing interpretability
methods (GradCAM, attention rollout, feature-based blind-spot detection), largely so I could explain
a failure mode to a stakeholder without hand-waving.

Since 2025 I've been Engineering Manager. I led the AI assessments MVP with a team of three, scaled it
into our AI GO! platform, and then led a team of eight across three locations through a
restructuring. The part I'm proudest of on the technical side is the LLM evaluation engine: 100+
benchmarks covering jailbreaks and prompt injection, bias, harmful content, with model-as-a-judge
scoring, plus a declarative dataset generation pipeline that took test set creation from two or three
days down to under two hours. I also contributed to
[COMPL-AI](https://github.com/compl-ai/compl-ai), a technical interpretation of the EU AI Act.

Before that: M.Sc. and B.Sc. at ETH Zurich, focused on machine learning and computer security. That
combination led to two papers on adversarial machine learning, one on
[boosting robustness without sacrificing accuracy](https://openreview.net/pdf?id=pMjhEd1r5TV) at a
NeurIPS 2022 workshop, and one on
[breaking and then improving network flow classifiers](https://lenders.ch/publications/conferences/CYCON24b.pdf)
at CyCon 2024.

The question I keep circling back to is how we know when a system is doing what we think it's doing.
Not the benchmark-score version of that question, but the version where you can point at a mechanism
and say *this is why it produced that*. Evaluation, interpretability, failure modes. Mostly tedious
work, and the part I find most interesting.

So that's roughly the plan for this blog: small experiments and what surprised me, things I believed
and then stopped believing, notes that will be useful to me in six months. I'd rather write something
narrow and concrete than something broad and hedged, which guarantees I'll be wrong in public
occasionally. I'll say so when I am.

Away from a keyboard I'm usually kitesurfing, ski touring, somewhere in the mountains, dancing salsa,
or lifting things.

Longer version on the [about page](/about). Reach me at
[y.merkli@gmail.com](mailto:y.merkli@gmail.com), [GitHub](https://github.com/ymerkli), or
[LinkedIn](https://linkedin.com/in/ymerkl).
