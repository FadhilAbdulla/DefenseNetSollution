---
title: "DDoS Attack Simulation: How to Test Your Defences Safely"
description: "Why DDoS protection that has never been tested often fails, what a controlled DDoS simulation covers, how to run one without taking production down, and what to fix afterwards."
date: "2026-12-16"
category: "Offensive Security"
tags: ["DDoS", "Resilience Testing", "WAF", "Dubai"]
cta:
  headline: "Never tested your DDoS protection?"
  offer: "We'll plan and run a controlled DDoS simulation with your ISP and protection provider, and report what held and what didn't."
  service: "waf-ddos-protection"
---

Many organisations pay for DDoS protection and assume it works. Then the first real attack hits and they discover the protection only covered the main website, the mitigation took 20 minutes to switch on, or the origin server's IP was public all along. A controlled DDoS simulation finds those gaps on your schedule instead of an attacker's.

## What a DDoS simulation is

A DDoS simulation sends controlled, authorised attack traffic at your services to measure how your defences respond. It is planned with your hosting provider, ISP and DDoS protection vendor, runs in agreed time windows, and can be stopped instantly.

It is **not** the same as a load test. Load tests model legitimate users. DDoS simulations model hostile traffic patterns your protection is supposed to recognise and drop.

## What to test

| Attack type | Example | What it tests |
|---|---|---|
| Volumetric | UDP floods, amplification | ISP and scrubbing capacity |
| Protocol | SYN floods | Firewalls, load balancers, connection tables |
| Application layer (L7) | HTTP floods, slow requests, expensive search pages | WAF rules, rate limits, bot protection, app performance |
| DNS | Query floods | DNS provider resilience |

Application-layer attacks deserve the most attention. They need little bandwidth, look like real users and often bypass network-level protection.

## Before the test

1. **Get written authorisation** from the asset owner and every provider in the path. Testing without it can breach contracts and laws.
2. **Agree scope**: exact targets, attack types, peak rates and time windows.
3. **Set stop conditions** and a direct line to stop the test immediately.
4. **Notify** your SOC, NOC and support teams so they treat it as an exercise.
5. **Record a baseline** of normal response times and error rates.
6. **Prefer staging** for the first run if it mirrors production protection; move to production in a low-traffic window.

## During the test

Increase intensity in steps. At each step, watch:

- Time until mitigation kicks in
- Whether legitimate test users can still get through
- Error rates and response times
- Alerts raised, and who saw them
- Whether the origin was reached directly, bypassing protection

## What we usually find

- **Origin IP exposed**: attackers can skip the CDN or scrubbing service entirely.
- **Only some assets protected**: the website is covered; the API, VPN or mail gateway isn't.
- **Manual "always on" switch**: mitigation needs someone to call the provider.
- **No L7 rate limits** on login, search and checkout pages.
- **Alerts nobody acts on**: monitoring fires, but no runbook exists.

## After the test

Fix in this order:

1. Hide and lock down origins so they only accept traffic from your protection provider.
2. Bring every internet-facing service under protection, including APIs and DNS.
3. Tune WAF rate limits and bot rules for your most expensive pages. See [WAF setup](/blog/waf-setup-dubai) and [why WAF users still get breached](/blog/waf-still-breached-common-gaps).
4. Write a DDoS runbook: who calls whom, in what order, with what information.
5. Re-test the gaps.

Plan to repeat the exercise at least once a year and after major infrastructure changes.
