---
title: Restaurant Management API
titleHighlight: Restaurant
slug: restaurant-management
summary: A backend for running a small restaurant, covering table bookings, a menu with recipes, ingredient stock, orders and daily sales reports.
kind: Restaurant operations API
year: 2026
shipped: 2026-11-30
tags: [backend]
featured: true
order: 3
role: Solo, backend
timeline: CodeAlpha internship · Nov 2026
stack: [Django, Django REST Framework, PostgreSQL, Simple JWT, drf-spectacular, pytest, Docker]
links:
  live: https://codealpha-restaurant-usxa.onrender.com
  code: https://github.com/Techy-Pabs/CodeAlpha_RestaurantManagement
  docs: https://codealpha-restaurant-usxa.onrender.com/api/docs/
cover:
  src: ../../assets/projects/restaurant-management/short-stock.webp
  alt: An order refused with 409 "Not enough stock for this order.", listing goat meat as short, with 500 g needed and 150 g available.
terminal:
  method: POST
  path: /api/orders/
  question: 2 x goat meat pepper soup
  trace: needs 500 g goat meat · 150 g in stock
  response: 409 · Not enough stock for this order.

problem:
  headline: A restaurant can't sell one table twice, or a dish it no longer has the ingredients for. Both happen when two requests arrive at the same moment.
  highlight: at the same moment.
  body: The Restaurant Management API lets the database settle both cases, keeps every stock change in a ledger, and reports sales by the restaurant's own day in Lagos.

partsTitle: What customers, staff and managers each see.
parts:
  - label: Bookings
    title: Free tables for a party
    body: Customers check which tables are free for a date, a time and a party size, then book. The API picks the smallest free table that seats the party.
    image:
      src: ../../assets/projects/restaurant-management/availability.webp
      alt: The availability endpoint for 2 December 2026 at 19:30 for a party of 4, listing free tables, starting with tables 3 and 5 with 4 seats and table 6 with 6 seats.
  - label: Orders
    title: Stock taken by recipe
    body: Staff place orders, and each order takes its ingredients from stock by recipe. If anything is short, nothing is taken and the answer lists every missing ingredient.
    image:
      src: ../../assets/projects/restaurant-management/short-stock.webp
      alt: An order refused with 409 "Not enough stock for this order.", listing goat meat as short, with 500 g needed and 150 g available.
  - label: Reports
    title: Sales by the restaurant's day
    body: Managers see paid orders, revenue and average order value for each day, counted by the day in Lagos, not the server's clock.
    image:
      src: ../../assets/projects/restaurant-management/sales-report.webp
      alt: The sales report from 28 to 30 November 2026 showing paid orders, revenue and average order value per day, with totals of 21 paid orders and 180,700.00 in revenue.
    link:
      label: Open API docs
      href: https://codealpha-restaurant-usxa.onrender.com/api/docs/

diagram:
  title: How one order takes its stock.
  steps:
    - label: Staff
      text: Places an order
    - label: Django REST API
      text: Adds up what the recipes need, per ingredient
    - label: PostgreSQL
      text: Locks the ingredient rows, always in the same order
      highlight: true
    - label: Stock ledger
      text: One stock movement per ingredient
    - label: Response
      text: 201, or 409 with every shortage

decisions:
  - title: No double bookings, enforced by the database
    body: A PostgreSQL exclusion constraint stops two bookings of one table from overlapping. A race test holds two customers at the same moment and expects one 201 and one 409. Without the constraint, both got the table. About once in 25 runs the database answered with a deadlock instead, so that case is now treated as a lost table, and 40 repeated runs pass.
  - title: Stock that never goes below zero
    body: An order adds up its recipes, locks the ingredients and takes them all at once, or nothing at all. Every change is a ledger entry that is never edited, so the entries always add up to the stock. Cancelling gives back exactly what the order took, and a race test for the last piece of chicken gives one 201 and one 409.
  - title: Reports by the Lagos day
    body: Times are stored in UTC, but a restaurant's day is a local day. An order paid at 00:30 on 5 December in Lagos counts for 5 December, and a test fails if the report uses UTC days. Revenue uses the price each dish had when it was ordered.

quality:
  - value: "584"
    label: tests with pytest
  - value: "40"
    label: repeated runs of the booking race test, all passing
  - value: CI
    label: lint and tests against Postgres 16 on every push
  - value: Live
    label: deployed on Render with Docker

results:
  - Tables can't be double booked, even by two requests at the same moment
  - Ingredient stock can't go below zero, with a ledger of every change
  - Daily sales, best sellers and stock alerts, counted by the Lagos day
  - 584 tests, run by GitHub Actions on every push with production settings
  - A live demo with Swagger docs, and a Docker setup for running it locally

nextSteps:
  - An index on the paid time, so reports stay fast over years of orders
  - Keep rate limit counts in Redis, so every server worker shares one count
---

I built this during the CodeAlpha Backend Development internship (virtual), November to December 2026. It was the third of four tasks.

The live demo runs on Render's free plan. If nobody has used it for a while, the free server can take up to a minute to wake up. The demo data resets on each restart.
