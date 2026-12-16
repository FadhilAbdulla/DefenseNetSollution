---
title: "Exposed Services Detection: Finding What You Left Open to the Internet"
description: "How external attack surface management finds forgotten servers, open admin ports, test sites and cloud storage before attackers do, and what to do with the results."
date: "2026-12-16"
category: "Offensive Security"
tags: ["Attack Surface Management", "EASM", "Exposure Management", "Asset Discovery"]
cta:
  headline: "Not sure what you have exposed?"
  offer: "We'll map your internet-facing assets and give you a ranked list of what to close first."
  service: "threat-surface-management"
---

Most breaches through the internet don't start with a clever exploit. They start with something nobody knew was there: a test server from a project two years ago, a remote desktop port opened "temporarily", a storage bucket shared publicly, or a VPN appliance that missed a patch. Exposed services detection is the work of finding those things before an attacker's scanner does.

## Why you can't rely on your asset list

Your CMDB lists what IT bought and registered. It usually misses:

- **Shadow IT**: sites and SaaS tools set up by marketing, HR or a vendor
- **Cloud sprawl**: test environments, public IPs and storage created by developers
- **Mergers and acquisitions**: domains and networks you inherited
- **Third parties**: agencies hosting your campaign sites or forms
- **Forgotten DNS**: subdomains still pointing at services that no longer exist

Attackers don't start from your CMDB. They start from the internet. So should you.

## How external attack surface management works

External attack surface management (EASM) builds your inventory from the outside in:

1. **Seed** with what you know: company names, main domains, IP ranges, cloud accounts.
2. **Discover** related assets: subdomains from DNS and certificate transparency logs, IP ranges, related domains from registration data.
3. **Fingerprint** each asset: open ports, running services, software versions, TLS certificates, login pages.
4. **Assess** risk: known vulnerabilities, default pages, exposed admin interfaces, expired certificates.
5. **Attribute** each asset to an owner who can fix it.
6. **Repeat** continuously, because your attack surface changes every week.

## What we find most often

| Finding | Why it matters |
|---|---|
| Remote desktop (RDP) open to the internet | Constant password spraying; a common ransomware entry point |
| Unpatched VPN and firewall appliances | Edge devices are a favourite target for mass exploitation |
| Admin panels (databases, CMS, monitoring) | Default or weak credentials, or known vulnerabilities |
| Forgotten test and staging sites | Old code, debug modes, real data |
| Public cloud storage | Accidental data exposure |
| Dangling DNS records | Subdomain takeover, used for phishing on your own domain |
| Expired or self-signed certificates | Signs of an unmanaged asset |

## Turning findings into fixes

A list of 400 open ports helps nobody. Rank each exposure by:

- **Exploitability**: is there a known exploit, or is it on CISA's KEV list? See [EPSS scores explained](/blog/epss-scores-explained).
- **Exposure**: is it reachable by anyone, or only from certain IPs?
- **Impact**: what could an attacker reach from it?
- **Ownership**: who can fix it today?

Then pick one of four actions for each: **remove** it, **restrict** it (VPN, IP allow list, zero trust access), **patch** it, or **accept** it with a documented reason.

## Make it continuous

A yearly scan is a snapshot. New assets appear every sprint. Build these habits:

- New internet-facing services need a ticket and an owner before go-live.
- Alerts for new subdomains, new open ports and new certificates on your domains.
- Monthly review of anything newly exposed.
- Decommissioning that includes DNS records, not just servers.

For a wider view of how this fits with threat modelling, see [attack surface vs threat surface](/blog/attack-surface-vs-threat-surface) and [finding inadvertent exposures](/blog/inadvertent-exposure-discovery).
