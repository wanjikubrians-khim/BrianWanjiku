---
title: "How I Shipped My First Real Machine Learning System"
slug: "how-i-shipped-my-first-ml-system"
date: "2026-09-22"
description: "The honest story of taking my first ML model from a Jupyter notebook to something people actually used in production."
excerpt: "My first model worked great in a notebook and fell apart in the real world. Here is what that taught me about shipping, not just training."
tags: ["machine learning", "lessons learned", "career"]
reading_time_minutes: 6
---

My first machine learning model was a demand forecaster, and I was very proud of it.
It scored beautifully in my notebook. Then it met the real world, and I learned that
training a model and shipping one are almost entirely different skills.

## The notebook lied to me (a little)

In the notebook, my data was clean because I had cleaned it once, by hand. In
production, the data arrived messy every single day: missing values, weird
encodings, the occasional column that changed meaning without warning. My
beautiful accuracy number was measured on a world that did not exist.

The first thing I actually needed was not a better model. It was a boring,
reliable pipeline that took raw data and produced the same features every time,
whether I was training or serving.

## What I got wrong

- **I optimized the metric, not the decision.** I chased a lower error when the
  business only cared about running out of stock less often.
- **I had no way to tell when the model was wrong.** No monitoring, no alerts.
  When it drifted, I found out from an angry message, not a dashboard.
- **I treated deployment as an afterthought.** It should have been the first thing
  I designed, not the last thing I bolted on.

## What finally worked

I rebuilt it with the boring parts first: a repeatable pipeline, a simple
baseline, and monitoring on the *inputs* so I could see the world shifting before
the predictions went bad. Only then did I make the model fancier.

The version that shipped was less clever than my notebook version. It was also the
first one that survived contact with real users. That trade felt bad as a student
and feels obviously correct now.

## The lesson I keep

A model that is understood, monitored, and boring will beat a brilliant model that
nobody can trust. I write that on a sticky note for every project now.
