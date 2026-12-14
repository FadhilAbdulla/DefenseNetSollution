---
title: "A Compromised Mailbox Is Sending Spam: The Containment Checklist"
description: "When Microsoft 365 blocks a user for outbound spam, unblocking them is the last step, not the first. The order of operations that stops the account being blocked again tomorrow."
date: "2026-12-14"
category: "Incident Response"
tags: ["Microsoft 365", "Exchange Online", "Business Email Compromise", "Defender for Office 365"]
cta:
  headline: "Mailbox blocked for sending spam?"
  offer: "Our incident team can help you regain control and unblock it safely."
  service: "incident-response"
---

The user calls the help desk: every email bounces with **550 5.1.8 Access denied, bad outbound sender**. Microsoft 365 has put them on the Restricted entities list because their mailbox sent far more mail than normal.

The tempting fix is to unblock them. Microsoft is clear that going over outbound limits is a sign of a compromised account, and that you should regain control of the account first. Unblock too early and the mailbox will be sending spam again within the hour.

## 1. Cut off the attacker

- **Reset the password** and **revoke sign-in sessions**, so stolen passwords and stolen session tokens both stop working.
- **Make sure MFA is enforced** for the account, ideally a phishing-resistant method.
- **Check sign-in logs** for where the attacker signed in from and which apps they used.

## 2. Remove what they left behind

Attackers set things up so they keep access or hide their tracks. Check for:

- **Inbox rules** that delete, move or forward messages, especially ones matching words like "invoice", "payment" or the help desk's name
- **Mailbox forwarding** to an outside address
- **New MFA methods** registered on the account
- **OAuth app consents** the user granted recently
- **Delegates and mailbox permissions** added to other accounts

## 3. Understand what was sent

Use message trace to see who received mail from the account during the compromise. If the spam went to partners or customers, warn them, because the next step is usually invoice fraud using the trust the spam just earned.

## 4. Unblock

Only now, in the Defender portal under **Email & collaboration > Review > Restricted entities**, select the user and choose **Unblock**. Exchange Online PowerShell can do the same with Remove-BlockedSenderAddress. Microsoft says restrictions are usually lifted within an hour, and within 24 hours at most.

## 5. Automate the boring parts

Much of this checklist can be automated safely: pulling the blocked list, checking for forwarding and suspicious inbox rules, revoking sessions, and posting a summary for an analyst. Keep the unblock decision with a person. That's the step where a mistake turns one spam incident into two.

## The takeaway

The outbound block is a symptom. Treat it as a confirmed account compromise, clean the mailbox, and unblock last.

## Need a hand with this?

If a mailbox is sending spam right now, our incident team can help you regain control and unblock it safely. [Talk to our incident team](/contact/?topic=compromised-mailbox-sending-spam) or see our [incident response service](/services/incident-response/).
