---
title: Django backend development
slug: django-backend-development
order: 4
shortName: Django backend
summary: Django REST Framework backends built around your business rules, with roles, workflows and database constraints, and tests that prove them.
tagline: Your business rules, enforced by the backend.
hero:
  headline: Django backends that keep your data correct, even under load.
  highlight: even under load.
  intro: "Django and Django REST Framework backends built around your business rules: roles and permissions, workflows that can't skip a step, database constraints that keep data correct under load, and tests that prove it. Delivered with Swagger docs, CI and Docker."
  cta: Discuss your Django backend
  image:
    src: ../../assets/projects/job-board/refused-move.webp
    alt: 'The Job Board API refusing a status change with 400 and the message "Cannot move an application from submitted to offered. Allowed: reviewing, rejected."'
goodFor: [Hiring and job platforms, Booking and reservation systems, Restaurant and stock management, Products with several user roles]
deliverablesIntro: A working Django REST API, documented, tested and deployed, with the rules of your business written into it.
deliverables:
  - title: Roles and permissions
    body: Separate access for each kind of user, like employers and candidates, or customers, staff and managers. Records a user isn't allowed to see can answer 404, so the API doesn't confirm they exist.
  - title: Workflows that can't skip a step
    body: Fixed stages, like a hiring pipeline or an order going from placed to paid. Every move is saved in a history, and a wrong move is refused with the moves that are allowed.
  - title: Constraints and row locks
    body: No double bookings, enforced by a PostgreSQL exclusion constraint. No overbooked events and no stock below zero, enforced by row locks, with a check constraint on stock as well. Each of these rules has a test that sends two requests at the same moment.
  - title: Swagger docs, CI and Docker
    body: Interactive API docs, a GitHub Actions pipeline that runs the linter and the tests on every push, and a Docker setup with a live deploy.
proof:
  project: job-board
  section: under-the-hood
  label: See the hiring workflow in Job Board
moreProof: [restaurant-management, event-registration]
faqTitle: Questions about Django backends.
faqs:
  - question: Why Django and Django REST Framework?
    answer: Django brings an admin, migrations and a database layer, and Django REST Framework adds serializers and permissions for the API. In all three projects the Django admin shows the records behind the API, like an application's full stage history or an order with its status history.
  - question: What happens when two people act at the same moment?
    answer: The database settles it. Event seats and ingredient stock are protected by row locks, and table bookings by an exclusion constraint, and each of these has a test that releases two requests together. In the Event Registration API that test failed 5 times out of 5 without the lock and passed 5 out of 5 with it.
  - question: How is it tested?
    answer: With pytest against a real PostgreSQL database, run by GitHub Actions on every push. The Event Registration, Job Board and Restaurant Management APIs have 207, 489 and 584 tests.
  - question: Can it handle file uploads?
    answer: Yes. The Job Board checks each resume by its content, not its name, stores it under a random name in private storage, and only lets the candidate and the employers who received it download it.
closing: Need a backend that keeps its rules?
---

Django and Django REST Framework backends built around your business rules: roles and permissions, workflows that can't skip a step, database constraints that keep data correct under load, and tests that prove it. Delivered with Swagger docs, CI and Docker.
