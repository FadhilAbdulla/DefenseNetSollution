---
title: "Pre-Launch Web App Security: A Go/No-Go Checklist"
description: "Your web app goes live next week. The checks you can run safely against production, the tests that belong on staging, and how to decide whether to launch."
date: "2026-12-14"
category: "Offensive Security"
tags: ["Web Application Security", "Checklist", "Penetration Testing", "OWASP"]
cta:
  headline: "Launching soon?"
  offer: "We run pre-launch security reviews and give you a clear go, go with fixes, or wait."
  service: "application-security"
---

The week before launch is the worst time to find a serious security problem, and the best time to find a small one. This checklist splits the work into what you can check safely on the live site and what you should only test on a staging copy.

## Safe to check on production

- **Security headers:** a content security policy, HSTS, frame protection and a sensible referrer policy.
- **TLS:** a valid certificate, modern protocols only, and HTTP redirecting to HTTPS.
- **Exposed extras:** API documentation pages, debug endpoints, admin panels, source maps, backup files and `.git` folders that should not be public.
- **Tokens in the browser:** where session tokens are stored, and whether cookies are marked Secure, HttpOnly and SameSite.
- **Third-party scripts:** analytics and chat widgets loaded on pages after login can see personal data. Keep them off authenticated pages unless you need them there.
- **Error pages:** no stack traces, framework versions or internal paths.

## Test on staging, not production

- **Access control:** can one user read or change another user's records by changing an ID in the request?
- **Rate limits:** on login, password reset, sign-up and any endpoint that sends email or SMS.
- **Input handling:** injection, file upload and anything that fetches a URL on the server's behalf.
- **Business logic:** skipping steps in a checkout or approval flow.

## Go or no-go

Write the findings in three groups. **Must fix before launch:** anything that exposes other users' data or lets someone take over an account. **Fix within 30 days:** hardening gaps with no direct exploit. **Accept with an owner:** low-risk items, written down and signed off. If the first group is empty, launch.

## The takeaway

A pre-launch review doesn't need to be a full penetration test. It needs to answer one question clearly: is anything here bad enough to wait?

## Need a hand with this?

We run pre-launch security reviews and give you a clear answer: go, go with fixes, or wait. [Book a pre-launch review](/contact/?topic=pre-launch-web-app-security-checklist) or see our [application security service](/services/application-security/).
