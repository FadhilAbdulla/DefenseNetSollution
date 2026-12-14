---
title: "We Had a WAF and Still Got Breached: Six Common Reasons"
description: "A web shell turns up on a site that sits behind a web application firewall. The six gaps we see most often, and a short checklist to close them."
date: "2026-12-14"
category: "Incident Response"
tags: ["WAF", "Web Shells", "WordPress", "Incident Response"]
cta:
  headline: "Is your WAF actually blocking anything?"
  offer: "We'll test your WAF from the outside and give you a short list of gaps to close."
  service: "waf-ddos-protection"
---

After a web shell is found on a website, the first question is usually "why didn't the WAF stop it?" A web application firewall helps, but only when it is in the path, in blocking mode and kept up to date. These are the gaps we find most often after the fact.

## Six common reasons

1. **It was only watching.** The WAF was left in detection or alert-only mode after go-live, so it logged the attack and let it through.
2. **The server could be reached directly.** The attacker went around the WAF to the server's own IP address, because the server accepted traffic from anywhere, not just from the WAF.
3. **A trusted address was abused.** An allowlisted IP, often one given to a vulnerability scanner, skipped inspection completely.
4. **The upload folder could run code.** The site accepted file uploads and the web server would execute a script placed in the upload folder. A file named with a different letter case, like `.PHP`, slipped past a case-sensitive rule.
5. **The signatures were old.** The WAF's rule set had not been updated in months, so a known plugin flaw had no matching rule.
6. **The vulnerable plugin was still there.** The WAF was treated as the fix, so the plugin itself was never updated.

## A short checklist

- Put the WAF in blocking mode, with a written list of any rules you turned off and why.
- Allow traffic to the server only from the WAF's addresses.
- Remove broad allowlists, or limit them to the scanner's schedule and paths.
- Deny script execution in upload folders at the web server, not only at the WAF, and match file extensions without regard to case.
- Turn on automatic signature updates and check they are working.
- Patch or remove the vulnerable component, then look for other web shells before you call it closed.

## The takeaway

A WAF is one layer. It fails quietly when it is bypassed, trusting or out of date, so test it the way an attacker would.

## Need a hand with this?

We'll test your WAF from the outside, including direct-to-server access and upload handling, and give you a short list of gaps to close. [Book a WAF check](/contact/?topic=waf-still-breached-common-gaps) or see our [WAF and DDoS protection service](/services/waf-ddos-protection/).
