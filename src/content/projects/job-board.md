---
title: Job Board API
titleHighlight: Board
slug: job-board
summary: A hiring backend where employers post jobs and move candidates through a pipeline, and candidates search, upload resumes and apply.
kind: Hiring platform API
year: 2026
shipped: 2026-11-25
tags: [backend]
featured: true
order: 2
role: Solo, backend
timeline: CodeAlpha internship · Nov to Dec 2026
stack: [Django, Django REST Framework, PostgreSQL, Simple JWT, Cloudflare R2, drf-spectacular, pytest, Docker]
links:
  live: https://codealpha-jobboard-lezq.onrender.com
  code: https://github.com/Techy-Pabs/CodeAlpha_JobBoard
  docs: https://codealpha-jobboard-lezq.onrender.com/api/docs/
cover:
  src: ../../assets/projects/job-board/search.webp
  alt: The job search endpoint answering a search for "python developer" with 2 results, led by "Python Developer, Health Records" at Greenleaf Health in Abuja.
terminal:
  method: GET
  path: /api/jobs/?q=python developer
  question: python developer
  trace: title weighs most · GIN index
  response: 200 OK · 2 jobs, ranked

problem:
  headline: A hiring tool holds private resumes and decisions about people. A resume anyone can open, or an application that skips a stage, breaks trust on both sides.
  highlight: A resume anyone can open,
  body: The Job Board API checks every uploaded file by its content, only lets the right people download a resume, and moves each application through fixed hiring stages with a full history.

partsTitle: What candidates, employers and the admin each see.
parts:
  - label: Job search
    title: Search that ranks by relevance
    body: Candidates search open jobs the way they would in a search engine. A match in the title counts more than a match in the skills or the description.
    image:
      src: ../../assets/projects/job-board/search.webp
      alt: The job search endpoint answering a search for "python developer" with 2 results, led by "Python Developer, Health Records" at Greenleaf Health in Abuja.
  - label: Hiring stages
    title: Moves that follow the rules
    body: Employers move each application one stage at a time. A move that skips a stage is refused, and the answer lists the moves that are allowed.
    image:
      src: ../../assets/projects/job-board/refused-move.webp
      alt: 'A status change refused with 400 and the message "Cannot move an application from submitted to offered. Allowed: reviewing, rejected."'
  - label: Admin
    title: A history for every application
    body: Every move is saved with who made it and an optional note, so the admin can see how an application reached its current stage.
    image:
      src: ../../assets/projects/job-board/stage-history.webp
      alt: The Django admin page for an application to "Backend Developer (Django) at BrightPath Logistics", now at Interview, with its history from submitted to reviewing, shortlisted and interview.
    link:
      label: Open API docs
      href: https://codealpha-jobboard-lezq.onrender.com/api/docs/

diagram:
  title: How one application moves forward.
  steps:
    - label: Employer
      text: Asks for a new status
    - label: Django REST API
      text: Checks the role and the allowed moves
      highlight: true
    - label: PostgreSQL
      text: Locks the row, saves the status and its history
    - label: After commit
      text: Notification and email to the candidate
    - label: Response
      text: The new status, or 400 with the allowed moves

decisions:
  - title: Resumes are checked by what they contain
    body: A PDF must start with the bytes of a real PDF, and a DOCX must be a zip that holds a Word document. Only the zip's file list is read, so a zip bomb can't fill memory. The file type the browser claims is ignored, and files are stored under random names.
  - title: Private storage, permission-checked downloads
    body: In production, resumes go to a private Cloudflare R2 bucket with no public link. The only way to get one is a download endpoint that allows the candidate who uploaded it and employers who received it. Everyone else gets 404, so they can't even tell it exists.
  - title: A fixed hiring workflow
    body: "Applications move from submitted to reviewing, shortlisted, interview and offered, or to rejected or withdrawn. Offered, rejected and withdrawn are final. Each move locks the application and saves its history in one transaction, so two people can't both move it at once."
  - title: Ranked full-text search in PostgreSQL
    body: Search uses PostgreSQL's own full-text search, with English word stems and the title weighted above skills and description. With 20,000 jobs a search takes about 2 ms, and a test fails if the database stops using the search index.

quality:
  - value: "489"
    label: tests with pytest
  - value: 2 ms
    label: search time over 20,000 jobs
  - value: CI
    label: lint and tests against Postgres 16 on every push
  - value: Live
    label: deployed on Render with Docker

results:
  - Resumes checked by content and only downloadable by the people allowed to see them
  - Every application follows the same hiring stages, with a full history
  - Search results ranked by relevance, backed by a database index a test protects
  - 489 tests, run by GitHub Actions on every push with production settings
  - A live demo with Swagger docs, and a Docker setup for running it locally

nextSteps:
  - Send emails from a task queue, so a slow mail server doesn't slow the request
  - Keep rate limit counts in Redis, so every server worker shares one count
---

I built this during the CodeAlpha Backend Development internship (virtual), November to December 2026. It was the fourth of four tasks.

The live demo runs on Render's free plan. If nobody has used it for a while, the free server can take up to a minute to wake up. The demo data resets on each restart.
