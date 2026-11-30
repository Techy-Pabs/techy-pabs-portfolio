---
title: URL Shortener
titleHighlight: Short
slug: url-shortener
summary: A link shortening service that turns long URLs into short links, sends visitors on to the original page and counts every click.
kind: Link shortening API
year: 2026
shipped: 2026-11-17
tags: [backend]
order: 5
role: Solo, backend
timeline: CodeAlpha internship · Nov to Dec 2026
stack: [Flask, PostgreSQL, SQLAlchemy, Pydantic, Flask-Limiter, pytest, Docker]
links:
  live: https://codealpha-urlshortener-0zcl.onrender.com
  code: https://github.com/Techy-Pabs/CodeAlpha_URLShortener
  docs: https://codealpha-urlshortener-0zcl.onrender.com/api/docs/
cover:
  src: ../../assets/projects/url-shortener/stats.webp
  alt: Swagger UI showing the stats for the short code lmvcGn6, with 1 click, the time of the last click and an expiry date 7 days after it was created.
terminal:
  method: POST
  path: /api/links
  question: the same long URL, a second time
  trace: one random link per URL · unique index
  response: 200 OK · same code lmvcGn6

problem:
  headline: A short link is only useful if it keeps working, and its click count only means something if it's right. Clicks that arrive together are easy to lose.
  highlight: easy to lose.
  body: The URL Shortener counts each click inside the database in one step, gives the same link back for the same URL, and lets links expire so a public demo doesn't keep them forever.

partsTitle: What a visitor and the link owner each see.
parts:
  - label: Shortening
    title: One link per URL
    body: Shortening a URL that already has a random link returns that link with 200, instead of making a new one. Custom codes are always separate links.
    image:
      src: ../../assets/projects/url-shortener/same-url.webp
      alt: Swagger UI showing the same URL shortened a second time, answered with 200 and the existing code lmvcGn6.
  - label: Custom codes
    title: Clear answers when a code is taken
    body: People can pick their own code. If someone already has it, the answer is 409 with a plain message, in the same JSON shape as every other error.
    image:
      src: ../../assets/projects/url-shortener/code-taken.webp
      alt: "Swagger UI showing a request for the custom code example-58ba5f refused with 409 and the message: The code 'example-58ba5f' is already taken."
  - label: Stats
    title: Every click counted
    body: The stats show the click count, when the link was created, when it was last clicked and when it expires.
    image:
      src: ../../assets/projects/url-shortener/stats.webp
      alt: Swagger UI showing the stats for the short code lmvcGn6, with 1 click, the time of the last click and an expiry date 7 days after it was created.
    link:
      label: Open API docs
      href: https://codealpha-urlshortener-0zcl.onrender.com/api/docs/

diagram:
  title: How one click is counted.
  steps:
    - label: Visitor
      text: Opens the short link
    - label: Flask
      text: Runs one UPDATE for the code
    - label: PostgreSQL
      text: Adds 1 under a row lock, skips expired links
      highlight: true
    - label: Response
      text: 302 to the original page, or 410 if it has expired

decisions:
  - title: Click counting that can't lose a click
    body: Each click is one database statement that adds 1 to whatever the count is at that moment. A test sends 20 clicks at once and expects exactly 20. The obvious version, which reads the count, adds 1 and saves it, counted only 2 of the 20.
  - title: The same URL gets the same link
    body: A partial unique index allows one random link per URL. When two requests for the same new URL arrive together, only one insert can succeed, and both people get the same code back.
  - title: Links that expire
    body: Links can expire after a set number of days, 7 on the public demo, so links strangers create there don't stay up forever. An expired link answers 410 and its click isn't counted. Creating links is also limited to 10 a minute per IP address.

quality:
  - value: "170"
    label: tests with pytest, against a real PostgreSQL database
  - value: 20/20
    label: clicks counted when 20 arrive at once
  - value: 7 days
    label: link expiry on the public demo
  - value: Live
    label: deployed on Render with Docker

results:
  - Every click counted, even when many arrive at the same moment
  - The same URL always gives back the same short link
  - Expired links stop working and stop counting
  - 170 tests, run by GitHub Actions on every push, which also checks the database migrations
  - A live demo with Swagger docs, and a Docker setup for running it locally

nextSteps:
  - Keep rate limit counts in Redis, so more server workers can share one count
---

I built this during the CodeAlpha Backend Development internship (virtual), November to December 2026. It was the first of four tasks.

The live demo runs on Render's free plan. If nobody has used it for a while, the free server can take up to a minute to wake up. Links made on the demo expire after 7 days.
