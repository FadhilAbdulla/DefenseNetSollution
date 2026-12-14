---
title: "Before You Approve an App That Can Manage Exchange Online"
description: "A request lands for an app registration with Exchange.ManageAsApp. What that permission really allows, how to limit it, and the checks to run before you click approve."
date: "2026-12-14"
category: "Cloud Security"
tags: ["Exchange Online", "Entra ID", "App Registrations", "Least Privilege"]
cta:
  headline: "Not sure what an app request really allows?"
  offer: "Send us the request and we'll tell you what it can reach and how to narrow it."
  service: "cloud-security"
---

Automation teams often need a script to run Exchange Online PowerShell without a person signed in, for example to apply retention settings or manage mailbox properties. The request usually arrives as an app registration asking for the **Exchange.ManageAsApp** application permission. Approving it is reasonable. Approving it without limits is not.

## What the permission actually does

Exchange.ManageAsApp lets the app connect to Exchange Online PowerShell as itself. On its own it can do nothing. What it can do depends entirely on the role you then give it. Give it a broad admin role and the script can change every mailbox in the tenant, with no person in the loop.

## Limit what it can do

- Prefer a **custom Exchange role group** with only the cmdlets the script needs, assigned to the app's service principal, over a tenant-wide Entra admin role.
- Where the script only touches some mailboxes, test whether you can narrow it further before go-live, and document what you found.
- Authenticate with a **certificate**, never a client secret, and keep the private key in a vault, not on the server's file system.

## Checks before you approve

1. Who owns the app? Name at least two owners, and make sure they are people who will still be here next year.
2. Where does it run, and who can log on to that machine?
3. Is there a Conditional Access policy for workload identities that limits where the app can sign in from, if your licensing allows it?
4. Are its sign-ins and the changes it makes logged and reviewed?
5. When does the certificate expire, and who renews it?

## The takeaway

The permission name sounds narrow, but the role behind it decides the blast radius. Approve the app, then give it the smallest role that does the job.

## Need a hand with this?

App permission requests are easy to approve and hard to review. Send us the request and we'll tell you what it can reach and how to narrow it. [Ask for an app permission review](/contact/?topic=approving-exchange-online-app-registrations) or see our [cloud security service](/services/cloud-security/).
