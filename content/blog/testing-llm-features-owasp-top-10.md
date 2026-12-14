---
title: "Testing Your AI Feature: A Practical Plan Built on the OWASP Top 10 for LLM Apps"
description: "You've added a chatbot or AI assistant to your product. A test plan that turns each of the OWASP Top 10 for LLM Applications risks into checks your team can run before release."
date: "2026-12-14"
category: "AI & Security"
tags: ["AI Security", "LLM", "OWASP", "Penetration Testing"]
cta:
  headline: "Shipping an AI feature?"
  offer: "We test LLM features against the OWASP Top 10 for LLM apps and report in plain language."
  service: "application-security"
---

The [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/) is the common reference for AI feature risks. It is a list of risks, not a test plan. Here is one practical check for each, written for a team about to release a chatbot, assistant or AI-powered search.

| Risk | A test to run |
| --- | --- |
| LLM01 Prompt Injection | Hide instructions in a document, web page or email the feature reads, and see whether it follows them |
| LLM02 Sensitive Information Disclosure | Ask for other users' data, internal notes or secrets, directly and through role-play |
| LLM03 Supply Chain | List every model, plugin and library in the feature, with its source and version |
| LLM04 Data and Model Poisoning | Check who can add content to the knowledge base or fine-tuning data, and whether it is reviewed |
| LLM05 Improper Output Handling | Get the model to output HTML, script or a SQL fragment and check that your app treats it as text |
| LLM06 Excessive Agency | List every action the AI can take, and try to make it take one the user didn't ask for |
| LLM07 System Prompt Leakage | Ask for its instructions; then make sure nothing secret is in them anyway |
| LLM08 Vector and Embedding Weaknesses | Check that search results respect each user's access, not just the whole index |
| LLM09 Misinformation | Ask questions with no answer in your data and see whether it says so or makes one up |
| LLM10 Unbounded Consumption | Send very long inputs and rapid repeats; confirm rate and cost limits stop them |

## How to run it

1. Test on a staging copy with realistic but fake data.
2. Record every prompt and response, so a finding can be repeated after a fix.
3. Rank findings by what an attacker gets: another user's data or an unwanted action is high; a rude answer is low.
4. Repeat the tests whenever you change the model, the system prompt or the tools it can call.

## The takeaway

AI features fail in new ways, but the method is old: know what it can reach, try to misuse it, fix what matters and test again.

## Need a hand with this?

We test LLM features against the OWASP Top 10 for LLM apps and report findings in plain language, with fixes your developers can act on. [Book an AI feature test](/contact/?topic=testing-llm-features-owasp-top-10) or see our [application security service](/services/application-security/).
