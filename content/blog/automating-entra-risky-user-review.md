---
title: "Automating Risky-User Review in Microsoft Entra ID Without Locking Out the Business"
description: "Risky users pile up fast. A simple daily automation that revokes sessions for medium and high risk users, respects your exclusions, and tells the team what it did."
date: "2026-12-14"
category: "Cloud Security"
tags: ["Entra ID", "Identity Protection", "Automation", "Microsoft 365"]
cta:
  headline: "Want risky-user review automated safely?"
  offer: "We build automations that act fast and keep a person in charge of the hard calls."
  service: "identity-access-management"
---

Microsoft Entra ID Protection flags users whose accounts show signs of compromise: leaked credentials, sign-ins from unfamiliar places, impossible travel. In most tenants the risky users list grows faster than anyone reviews it. A user flagged as high risk on Monday and still active on Friday is a gap.

A small automation closes most of that gap without taking decisions away from people.

## Start with policy, then automate the rest

The first line of defence is **risk-based Conditional Access**: block or challenge sign-ins when sign-in risk or user risk is medium or high, and require a secure password change for high user risk. If you already have that, the automation's job is the follow-up the policy doesn't do: dealing with sessions that are already open.

## What the automation does

Run it twice a day, for example early morning and mid-afternoon:

1. **Read the risky users list** through the Microsoft Graph risky users API, keeping only users at medium or high risk who are still at risk.
2. **Apply your scoping rules.** Use the same inclusion and exclusion groups your other identity automations use. Break-glass accounts, certain service accounts and VIPs handled by hand belong in exclusions. Consistency matters: two automations with different exclusion lists will eventually disagree about the same user.
3. **Revoke sign-in sessions** for the remaining users. This invalidates refresh tokens, so the attacker's stolen session stops working and the real user simply signs in again.
4. **Leave password resets to policy.** For high risk, let Conditional Access require the secure password change at next sign-in. The automation doesn't reset passwords itself, which keeps it reversible and low impact.
5. **Post a summary** to the security team's channel: who was actioned, at what risk level, and who was skipped because of an exclusion.

## Why revoke and not disable?

Disabling an account stops the attacker and the user at the same time, and someone has to undo it. Revoking sessions removes the attacker's foothold while the real user keeps working after a fresh sign-in, with MFA and Conditional Access checked again. It's the safest action that still changes something.

Note that access tokens already issued stay valid until they expire, usually within the hour, unless the application supports continuous access evaluation.

## What to watch

- **Repeat offenders.** A user revoked three days in a row needs a person to look at them.
- **Dismissals.** If analysts dismiss risk, record why. Dismissing to make the list shorter hides real compromises.
- **Permissions.** Give the automation's app registration only what it needs to read risky users and revoke sessions, and store its secret in a vault.

## The takeaway

Risk detection only helps if something happens afterwards. A twice-daily revoke-and-report job costs little, rarely affects users, and means a flagged account can't keep a stolen session for days.

## Need a hand with this?

We build risky-user automations that act fast and keep a person in charge of the hard calls. [Talk to us about automation](/contact/?topic=automating-entra-risky-user-review) or see our [identity and access management service](/services/identity-access-management/).
