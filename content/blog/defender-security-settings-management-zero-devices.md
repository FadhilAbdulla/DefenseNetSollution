---
title: "Your Defender Policy Says Zero Devices: Security Settings Management Explained"
description: "You built an endpoint security policy for servers that aren't in Intune, assigned it, and nothing applied. The setup steps that are easy to miss, and how to check each one."
date: "2026-12-14"
category: "Security Operations"
tags: ["Microsoft Defender for Endpoint", "Intune", "Servers", "Troubleshooting"]
cta:
  headline: "Policies built but not landing?"
  offer: "We'll check your Defender and Intune setup and tell you why devices aren't picking up policy."
  service: "managed-edr-xdr"
---

Microsoft Defender for Endpoint can apply antivirus, firewall and attack surface reduction policies to devices that are not enrolled in Intune, such as servers. This is called security settings management. It is a good way to manage server protection from one place. It also has several switches, and if any one of them is off, the policy report shows zero devices and no error.

## Check these in order

1. **The Intune switch.** In the Intune admin center, under the Microsoft Defender for Endpoint connector, the setting that allows Defender for Endpoint to enforce endpoint security configurations must be on.
2. **The enforcement scope in Defender.** In the Defender portal settings for configuration management, check which operating systems are in scope, and whether you limited it to devices with a specific tag.
3. **The device is onboarded and healthy.** It must report to Defender for Endpoint, and its management status should show it as managed by Defender for Endpoint, not as unsupported or failed.
4. **The device appears in Entra ID.** Security settings management creates a device object; your policy's group must contain that object, not just the server's name in a spreadsheet.
5. **Group membership.** If you use dynamic groups, confirm the rule matches how these devices are actually named and tagged.

## Give it time, then check the device

After the last fix, allow time for the device to check in. Then confirm on the device itself, for example with `Get-MpPreference`, that the settings you set are the settings it has.

## The takeaway

Zero applied devices is rarely a broken policy. It is usually one switch, one scope or one group. Walk the chain from the tenant setting to the device and you will find it.

## Need a hand with this?

We set up and fix Defender for Endpoint deployments, including servers that sit outside Intune. [Ask us to check your setup](/contact/?topic=defender-security-settings-management-zero-devices) or see our [managed EDR and XDR service](/services/managed-edr-xdr/).
