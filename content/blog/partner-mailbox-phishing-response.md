---
title: "When the Phishing Email Comes From a Partner's Real Mailbox"
description: "A trusted supplier's account is compromised and starts sending your staff links. Why it passes your filters, how it spreads, and what to do in the first hour."
date: "2026-12-14"
category: "Incident Response"
tags: ["Phishing", "Business Email Compromise", "Microsoft Defender for Office 365", "Incident Response"]
cta:
  headline: "Partner phishing landing in your inbox right now?"
  offer: "Our incident team can help you contain it today and close the gaps afterwards."
  service: "incident-response"
---

The email comes from a real person at a company you work with. It passes SPF, DKIM and DMARC, because it really was sent from their mailbox. It says "please review the attached document", and the attachment is a PDF with a link to a sign-in page. A few of your staff click. Soon one of your own mailboxes starts sending the same email to its contacts.

## Why it gets through

- **Authentication passes.** The sender's domain is genuine, so the checks built to stop spoofing have nothing to stop.
- **Safe senders lists.** If users or admins marked the partner as trusted, filtering is relaxed for exactly this sender.
- **The link is inside a file.** Links in a PDF are not always rewritten or checked at click time the way links in the email body are, so you may see less click data.
- **The sign-in page looks right.** Modern kits copy your own branding and can relay MFA in real time.

## The first hour

1. Search all mailboxes for the message by sender and subject, and remove every copy.
2. Block the sending address and the phishing domain in your tenant block list for now.
3. Find who clicked and who entered credentials. Reset their passwords, revoke their sessions and check for new MFA methods and inbox rules.
4. Tell the partner through a known phone number, not by replying to the email.
5. Warn your staff with a short note and a screenshot of the email.

## Close the gaps afterwards

- Remove broad safe-sender entries for partner domains.
- Require a compliant device or a trusted location to register new MFA methods, so a stolen password can't add the attacker's phone.
- Move high-value users to phishing-resistant MFA.

## The takeaway

You can't filter your way out of a partner's compromise. Speed of clean-up and limits on what a stolen password can do matter more.

## Need a hand with this?

If this is happening now, our incident team can help you contain it today and close the gaps afterwards. [Talk to our incident team](/contact/?topic=partner-mailbox-phishing-response) or see our [incident response service](/services/incident-response/).
