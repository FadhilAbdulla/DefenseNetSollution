---
title: "It's Internal, So It's a False Positive? Triaging Exploit Alerts on Internal Web Servers"
description: "An exploit alert on an internal-only web server is not a false positive by default. How to find the real source behind a load balancer, tell a scanner from an attacker, and decide."
date: "2026-12-14"
category: "Security Operations"
tags: ["Alert Triage", "Web Servers", "Defender for Endpoint", "False Positives"]
cta:
  headline: "Closing alerts as \"internal\" without a second look?"
  offer: "We'll review a sample of your closed alerts and show you which ones deserved more."
  service: "managed-soc"
---

A deserialization exploit alert fires on an intranet web server. The first reply on the ticket is: "That server isn't on the internet, so it must be a false positive."

It's an understandable reaction, and it's usually wrong. The detection says the exploit traffic happened. Whether the server is internal doesn't change that. The real question is different: **was the activity authorised?**

## Valid detection, open question

Separate two questions that often get mixed up:

1. **Did the behaviour happen?** If the endpoint sensor saw exploit payloads reach the web application, the detection is valid. Calling it a false positive closes it on the wrong grounds.
2. **Was it allowed?** An internal vulnerability scan, a penetration test or a vendor's health check can produce exactly the same traffic. That makes the alert a *benign true positive*. It doesn't make it false.

Internal servers matter because attackers who are already inside, through a phished laptop or a compromised VPN account, go after internal applications next. Internal web servers are also patched less often than internet-facing ones.

## Finding the real source

Most internal web farms sit behind a load balancer or application delivery controller. Two traps follow from that:

- **The server sees the load balancer, not the client.** If every request seems to come from the same one or two internal addresses, those are probably the load balancer. The real client address is in the load balancer's logs, or in the web server logs if the load balancer passes it on.
- **X-Forwarded-For can be forged.** A client can set this header to anything. Trust only the value your own load balancer adds. A request that arrives with a public or random X-Forwarded-For value already in it is a sign of a scanner or an attacker trying to confuse you.

## Scanner or attacker?

Automated scanners leave fingerprints. They probe for products you don't run, like a different CMS or a collaboration tool, in rapid sequence. They use the user agents and paths of well-known tools. Targeted attackers are quieter and focus on the one application they mean to exploit.

If it looks like a scanner, the next step is simple: find out whose. Check your vulnerability management schedule, recent penetration test bookings and any vendor with scanning rights. If nobody owns it, treat it as hostile.

## Did it work?

Whatever the source, check for signs of success:

- The web server process starting command shells or other unusual child processes
- New or changed files in web directories, especially script files
- Unusual modules loaded into the web server process
- New outbound connections from the server, or connections to other internal servers it doesn't normally talk to

## Closing it properly

If the source is authorised and nothing succeeded, close it as a benign true positive and note who ran the scan. Then fix the process: authorised scans should be announced in advance with their source addresses, so the next alert takes minutes instead of days.

If no one owns the source, it's an incident. Internal doesn't mean safe.

## Need a hand with this?

Too many alerts closed as "internal" without a second look? We'll review a sample of your closed alerts and show you which ones deserved more. [Ask for an alert review](/contact/?topic=internal-false-positive-alert-triage) or see our [managed SOC service](/services/managed-soc/).
