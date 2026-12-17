---
title: "The Equifax 2017 Data Breach: What Happened and the Lessons That Still Apply"
description: "How one unpatched Apache Struts flaw and an expired certificate exposed data on about 147 million people at Equifax in 2017, the official breach sites, the settlement, and lessons for security teams."
date: "2026-12-17"
category: "Threat Intelligence"
tags: ["Equifax", "Data Breach", "Case Study", "Patch Management", "Apache Struts"]
cta:
  headline: "Could one missed patch do this to you?"
  offer: "We'll check your internet-facing apps for known exploitable flaws and test whether your monitoring would spot data leaving."
  service: "vulnerability-management"
---

In 2017, attackers broke into Equifax, one of the three big US credit bureaus, and stole personal data on about **147 million people**: names, dates of birth, Social Security numbers and addresses, plus around 209,000 payment card numbers. Few breaches have been studied as closely. The US Government Accountability Office (GAO), the House Oversight Committee and a Senate subcommittee all published detailed reports, and they reached the same conclusion: the breach was preventable.

This case study explains what happened, clears up the confusion about the "Equifax breach 2017" websites, and pulls out the lessons that still apply to any organisation today.

## Looking for the Equifax breach website?

If you searched for "equifaxbreach2017.com", you were probably looking for one of these:

- **equifaxsecurity2017.com** was the site Equifax set up in September 2017 so people could check whether they were affected.
- **equifaxbreachsettlement.com** is the official site for the 2019 settlement. The deadline for initial claims was 22 January 2020 and the extended claims period ended on **22 January 2024**, so new claims can no longer be filed.

The breach response itself became a lesson in phishing risk. Because Equifax used a brand-new domain instead of a page on equifax.com, a developer registered the lookalike **securityequifax2017.com** to show how easy it was to impersonate. Equifax's own Twitter account then linked people to the lookalike site several times by mistake. Always be wary of any "Equifax breach" site that isn't one of the two official addresses above.

## Timeline

| Date | What happened |
|---|---|
| 7–8 March 2017 | A critical flaw in Apache Struts (CVE-2017-5638) is made public and patched; US-CERT warns organisations to update. |
| ~10 March 2017 | Attackers start scanning Equifax for the flaw. |
| March 2017 | Equifax circulates the alert internally but does not patch its online dispute portal, which runs Struts. |
| 13 May 2017 | Attackers exploit the portal and begin moving through the network. |
| May–July 2017 | Over 76 days, they run about 9,000 queries against 51 databases and take data out in small chunks. |
| 29 July 2017 | Equifax renews an expired certificate on a traffic-inspection device, which immediately shows suspicious traffic. |
| 7 September 2017 | Equifax announces the breach publicly, about six weeks after discovering it. |
| July 2019 | Equifax agrees a settlement with the FTC, CFPB and states of at least $575 million, potentially up to $700 million. |
| February 2020 | The US Justice Department charges four members of China's People's Liberation Army with the hack. |

## How the attack worked

### 1. A known, critical flaw went unpatched

CVE-2017-5638 let anyone send a crafted request to an Apache Struts web application and run commands on the server. Exploit code was public within days. Equifax's own policy required critical patches within 48 hours, and the US-CERT alert was shared with staff. But the patch was never applied to the consumer dispute portal (known as ACIS), a legacy system.

A vulnerability scan after the alert also failed to find the vulnerable version, so nobody realised the portal was exposed.

### 2. Weak segmentation let attackers move freely

Once inside the portal, the attackers found credentials stored in plain text and used them to reach dozens of databases far beyond the portal itself. A flat network meant one compromised web app led to the crown jewels.

### 3. Monitoring was blind for months

Equifax had a device to inspect encrypted network traffic for signs of data theft. Its digital certificate had expired months earlier, so it wasn't inspecting anything. The attackers' encrypted data transfers went unnoticed until the certificate was renewed on 29 July, when the suspicious traffic was spotted almost immediately.

### 4. A slow and confusing response

Equifax took about six weeks to announce the breach. The separate breach website, its early security problems and the tweets pointing to a lookalike domain added to the damage to public trust.

## The cost

- **About 147 million people affected**, mostly in the US, plus consumers in the UK and Canada.
- **A settlement of at least $575 million**, potentially up to $700 million, with the FTC, the CFPB and US states and territories. At the time, it was the largest data breach settlement in US history.
- **Senior leadership departures**, years of regulatory oversight and a large security rebuild.

## Lessons that still apply in 2026

### Know every internet-facing application

You can't patch what you don't know you're running. Keep an inventory of internet-facing apps and the frameworks inside them, and check it from the outside. See [exposed services detection](/blog/exposed-services-detection-easm).

### Patch exploited flaws on a deadline, and verify

A policy only works if someone confirms each critical patch was actually applied. Prioritise vulnerabilities with public exploits or active exploitation, such as those on CISA's KEV list. See [CVE patching prioritisation](/blog/cve-patching-prioritisation).

### Check that your scanners can see what matters

Equifax's scan missed the vulnerable portal. Test your scanners against known-vulnerable systems, and back them up with software inventories (SBOMs) for important apps.

### Segment, and never store credentials in plain text

A breach of one web app shouldn't open the door to every database. Separate networks by function, restrict database access to the apps that need it, and keep secrets in a vault.

### Monitor your monitoring

Track certificate expiry and the health of every security control, not just the alerts they raise. A silent sensor is worse than no sensor, because it gives false confidence. See [security control validation](/blog/security-control-validation).

### Practise your breach response

Decide in advance who approves disclosure, which domain you'll use (a page on your main domain is far harder to impersonate), and how customers can verify they're talking to you. See [digital forensics: the first hour](/blog/digital-forensics-first-hour).

## Sources

- US GAO, *Data Protection: Actions Taken by Equifax and Federal Agencies in Response to the 2017 Breach* (GAO-18-559), August 2018
- US House Committee on Oversight and Government Reform, *The Equifax Data Breach*, December 2018
- US Senate Permanent Subcommittee on Investigations, *How Equifax Neglected Cybersecurity and Suffered a Devastating Data Breach*, March 2019
- Federal Trade Commission, *Equifax to Pay $575 Million as Part of Settlement with FTC, CFPB, and States*, July 2019
- US Department of Justice, indictment of four PLA members for the Equifax intrusion, February 2020
- Equifax Data Breach Settlement, equifaxbreachsettlement.com
