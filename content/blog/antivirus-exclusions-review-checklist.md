---
title: "Antivirus Exclusions: A Review Checklist for New Servers"
description: "Exclusions are where malware hides. A practical checklist for reviewing antivirus and EDR exclusions before a new server goes live, and how to confirm what is really applied."
date: "2026-12-14"
category: "Security Operations"
tags: ["Microsoft Defender", "EDR", "Server Hardening", "Checklist"]
cta:
  headline: "Want your exclusion lists checked?"
  offer: "Send us your exclusion policy and we'll mark each entry keep, narrow or remove."
  service: "managed-edr-xdr"
---

A new application server arrives with a request: "please add these antivirus exclusions, the vendor needs them". The list is often copied from an old install guide, and every entry is a place your endpoint protection will not look. Attackers know this and drop tools into excluded folders on purpose.

## Red flags in an exclusion request

- **Whole drives or broad folders** like a data drive root or a temp folder.
- **File extensions excluded everywhere**, such as every .exe, .dll, .ps1 or .bat on the machine.
- **Common processes** like PowerShell or a script host excluded by name.
- **Typos and stray spaces** in paths. An entry with a trailing space or a wrong drive letter protects nothing and hides the fact that the real path is scanned, or isn't.
- **No owner or reason** written next to each entry.

## How to review

1. Ask the vendor for their current exclusion guidance, not the one in the old install guide.
2. Prefer narrow, specific paths over extensions, and process exclusions only where the vendor insists.
3. Put exclusions in a policy per server role, so a database server's exclusions don't land on a web server.
4. Record an owner and a review date for every entry.

## Confirm what is really applied

Policies merge and drift. On the server itself, run `Get-MpPreference` and read `ExclusionPath`, `ExclusionExtension` and `ExclusionProcess` to see the final list Defender is using. Compare it with what was approved. If your tenant hides local exclusions from admins, check the setting that controls that before you trust an empty result.

## The takeaway

Every exclusion is a decision to stop looking. Keep them narrow, owned and reviewed, and check the server itself rather than the policy screen.

## Need a hand with this?

We can review your exclusion policies and mark each entry keep, narrow or remove, with the reason. [Ask for an exclusions review](/contact/?topic=antivirus-exclusions-review-checklist) or see our [managed EDR and XDR service](/services/managed-edr-xdr/).
