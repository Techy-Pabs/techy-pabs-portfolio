---
title: Event Registration API
titleHighlight: Event
slug: event-registration
summary: A booking backend where organisers publish events with a fixed number of seats, and people register and cancel without an event ever being overbooked.
kind: Event booking API
year: 2026
shipped: 2026-11-17
tags: [backend]
order: 4
role: Solo, backend
timeline: CodeAlpha internship · Nov to Dec 2026
stack: [Django, Django REST Framework, PostgreSQL, Simple JWT, drf-spectacular, pytest, Docker]
links:
  live: https://codealpha-eventreg.onrender.com
  code: https://github.com/Techy-Pabs/CodeAlpha_EventRegistration
  docs: https://codealpha-eventreg.onrender.com/api/docs/
cover:
  src: ../../assets/projects/event-registration/event-full.webp
  alt: Swagger UI showing a registration for event 5 refused with 409 and the message "Event is full."
terminal:
  method: POST
  path: /api/events/5/register/
  question: Docker Hands-on Lab, 0 seats left
  trace: row lock on the event · seats counted
  response: 409 · Event is full.

problem:
  headline: Picture an event with one seat left and two people pressing register at the same moment. A simple seat check lets both of them in.
  highlight: lets both of them in.
  body: The Event Registration API locks the event while it counts the seats, so the second request waits, sees the event is full and gets a clear answer.

partsTitle: What attendees and organisers each see.
parts:
  - label: Event list
    title: Seats left, from the database
    body: Anyone can browse upcoming published events. Each one shows how many seats are left, counted by the database in the same query as the list.
    image:
      src: ../../assets/projects/event-registration/event-list.webp
      alt: The public event list in Swagger UI, showing Docker Hands-on Lab in Port Harcourt with 0 of 2 seats left and Intro to Django REST Framework in Lagos with 29 of 30 seats left.
  - label: Registering
    title: A clear answer when it's full
    body: Registering for an event with no seats left returns 409 with a plain message, instead of a booking that can't be honoured.
    image:
      src: ../../assets/projects/event-registration/event-full.webp
      alt: Swagger UI showing a registration for event 5 refused with 409 and the message "Event is full."
  - label: Organisers
    title: Who is coming
    body: Organisers see the confirmed attendees of their own events, with their contact details. Nobody else can see that list.
    image:
      src: ../../assets/projects/event-registration/attendees.webp
      alt: The attendees endpoint for event 4 in Swagger UI, listing 2 confirmed attendees with their usernames and emails.
    link:
      label: Open API docs
      href: https://codealpha-eventreg.onrender.com/api/docs/

diagram:
  title: How one registration is checked.
  steps:
    - label: Attendee
      text: Registers for an event
    - label: Django REST API
      text: Opens a database transaction
    - label: PostgreSQL
      text: Locks the event row, so a second request waits
      highlight: true
    - label: Seat count
      text: Counts the confirmed registrations
    - label: Response
      text: 201, or 409 Event is full

decisions:
  - title: No overbooking, proven by a race test
    body: Registering locks the event row inside a transaction, so two requests for the last seat take turns. A test releases two users at the same moment and expects one 201, one 409 and one booking. With the lock removed the test failed 5 times out of 5. With it, it passed 5 times out of 5.
  - title: One booking per person, kept by the database
    body: Each person can hold at most one confirmed registration per event. The rule lives in the database, so it holds even for data entered through the admin, and registering again after a cancellation still works.
  - title: Hidden means not found
    body: Drafts and past events are only visible to the organiser who made them. Anything a user isn't allowed to see returns 404, so the API never confirms that it exists.

quality:
  - value: "207"
    label: tests with pytest
  - value: 5/5
    label: race test passes with the lock, and fails 5 of 5 without it
  - value: CI
    label: lint and tests against Postgres 16 on every push
  - value: Live
    label: deployed on Render with Docker

results:
  - Events can't be overbooked, even when two people take the last seat at once
  - Organisers manage their own events and see who is coming
  - People can cancel before an event starts and register again later
  - 207 tests, run by GitHub Actions on every push
  - A live demo with Swagger docs, and a Docker setup for running it locally

nextSteps:
  - Keep rate limit counts in Redis, so every server worker shares one count
  - Logging out doesn't end an access token already issued, so keep its 15 minute lifetime short
---

I built this during the CodeAlpha Backend Development internship (virtual), November to December 2026. It was the second of four tasks.

The live demo runs on Render's free plan. If nobody has used it for a while, the free server can take up to a minute to wake up.
