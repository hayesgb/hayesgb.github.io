---
title: Invent or Engineer?
subtitle: Finding the line between the two
description: A robotics coach said to engineer, not invent. Enterprise IT often says invention is the product team's job. US patent law draws the line more precisely, and it doesn't follow job titles.
tags: [invention, engineering, architecture, patents]
pubDate: 2026-11-30
draft: false
---

## "Engineer it, don't invent it"

Years ago I mentored a FIRST Robotics team. One conversation from that time has stuck with me. Partway through the build season, the coach pulled the students together and told them plainly that they had a short window to solve the challenge, and that they needed to engineer a solution, not invent one.

His point was practical. When you engineer, you draw on existing, well-tested tools, designs and capabilities, and you assemble them, perhaps in a new way, to solve the problem in front of you. Everyone who used those parts before you has already answered the reliability questions. When you invent, you take all of that uncertainty on yourself, and with six weeks and a competition date, that's a risk you rarely want.

Enterprise IT has its own version of that advice.

## "Architecture doesn't invent"

A common view in enterprise IT runs like this: architects build reliably and repeatably from proven patterns, and invention is the product team's job. Product comes up with the new thing; architecture builds a dependable system around it.

That view has never sat right with me. I hold patents in coatings chemistry, and patents that apply machine learning to real-world domains such as hospital hygiene. I did most of that work while architecting solutions, not while sitting in a product role. So either I had been doing someone else's job, or that boundary isn't quite where it's usually drawn.

I don't think the right question is who is allowed to invent. The question is what actually counts as invention, and where the boundary between it and engineering lies.

## The strictest definition we have

The most rigorous line I know comes from US patent law. To be patentable, an invention must be new, useful and non-obvious. That last test is the interesting one. Something is obvious if a person having ordinary skill in the relevant field would have arrived at it by combining what is already known.

Read that carefully and it's almost a definition of engineering. The skilled practitioner, applying and combining known solutions the way their peers would expect, is doing exactly what the robotics coach asked for. Engineering lives on the obvious side of the line. Invention begins where a competent practitioner would not have reached for the solution.

This framing has two consequences that matter a great deal in practice.

## The line moves over time

What counts as obvious is not fixed. When transformer architectures appeared, they were a genuine invention. Today, fine-tuning one is routine work. The same is true of countless patterns we now treat as standard: each began as someone's non-obvious leap, and then became part of the toolkit.

That means the well-tested patterns architects rely on are yesterday's inventions, matured. Engineering and invention aren't opposites so much as stages. Invention feeds the pattern library; engineering draws from it.

## Obviousness depends on the field

The patent test asks what's obvious to someone skilled in the *relevant* art. That qualifier changes everything. A technique that is routine to a machine learning practitioner can be entirely non-obvious to someone working in hospital hygiene or industrial coatings, because practitioners there would never think to reach for it.

My own hygiene work is a good example. It started with a problem, not a technology. To a machine learning practitioner, the methods were unremarkable. The invention wasn't the model. It was the mapping: recognizing that this problem, in this domain, could be solved this way, in a manner nobody skilled in that field would have predicted.

## Does "product invents, architecture builds" hold up?

Only partly.

Product teams do invent something real: they frame the problem and define the value. But a problem statement isn't an invention in the sense the law, or most engineers, mean. "Track hand hygiene compliance" is a goal. What can be invented is a specific, non-obvious technical way of achieving it, and conceiving that usually falls to the architects and engineers.

In the US, inventorship turns on who conceived the claimed solution, not on job title. If an architect shaped how a solution works in a way that wasn't obvious to the field, they are an inventor.

A fairer version of the "product invents, architecture builds" view might be this: product invents the question; engineering usually answers it with known patterns; and invention happens wherever the answer isn't obvious to the field. It sits where the problem meets the technique.

## What this means for architects

None of this undermines the instinct to build from proven patterns. Staying on the obvious side of the line is often exactly right. Predictability is what makes systems reliable, supportable and safe to run at scale. The robotics coach was right, too.

But it reframes the choice. Invention isn't something that belongs to another team. It's a risk you take on deliberately, in a specific place, and then engineer everything around. The discipline isn't avoiding invention. It's knowing when you're doing it. And when you've solved a problem in a way your field wouldn't have predicted, you have invented something, and it's worth saying so.
