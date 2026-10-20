# NexKit.dev — 30-Day Launch & Viral Growth Playbook

This document contains ready-to-execute copy, launch posts, and 15–30s short video scripts designed to drive high-intent developer and creator traffic to `https://nexkit.dev`.

---

## 📅 The 30-Day Launch Timeline (Quick Reference)

* **Days 1–7 (Foundation):** Verify mobile responsive layout, test local client-side privacy, verify sitemap in Google Search Console.
* **Days 8–14 (Launch & Feedback):** Publish 15-30s demo videos, launch on Reddit & Show HN, monitor incoming feedback via the "Request a Tool" widget.
* **Days 15–21 (Search & Engagement Optimization):** Monitor Google Search Console impressions, check FAQ rich snippets, optimize related tools click-through.
* **Days 22–30 (Double Down on Top Tools):** Identify which tool generates the most returning users and shares (e.g. PII Redactor or Teleprompter) and roll out Pro capabilities.

---

## 🎬 15–30 Second Short Demo Video Scripts (Shorts / Reels / TikTok / X)

### Video 1: "cURL to TypeSafe Fetch in 3 Seconds"
* **Target Audience:** Frontend & Full-Stack Developers
* **Visual:** Screen recording of Chrome DevTools Network Tab ➔ Copy cURL ➔ Open `nexkit.dev/tools/curl-to-typesafe` ➔ Paste ➔ Instant typed Fetch code.
* **Voiceover / Caption:**
  > *"Stop manually writing API fetch calls. When you inspect network requests in DevTools, right click ➔ 'Copy as cURL'. Paste it into NexKit, and boom — instant TypeScript Fetch with headers and response types. 100% free, runs in your browser. Link in bio."*

### Video 2: "Don't Paste Customer Data into ChatGPT Before Doing This"
* **Target Audience:** AI Engineers, Customer Support, Managers
* **Visual:** Screen showing raw customer logs with emails and phone numbers ➔ Paste into `nexkit.dev/tools/pii-redactor` ➔ 1 click redacts all emails & phone numbers into tokens.
* **Voiceover / Caption:**
  > *"If you paste raw customer logs or support tickets into ChatGPT, you might be leaking PII. Use NexKit's Client-Side PII Redactor. It masks credit cards, phone numbers, and secrets locally in your browser before you send it to any AI model. Protect your customer data."*

### Video 3: "Free Teleprompter with Glass Mirror Mode"
* **Target Audience:** YouTube Creators, Founders Recording Pitch Demos
* **Visual:** Laptop screen with `nexkit.dev/tools/teleprompter` scrolling smoothly, hitting spacebar to pause, toggling the cyan eye-line target and mirror mode.
* **Voiceover / Caption:**
  > *"Tired of memorizing video scripts or paying \$15/month for basic teleprompter apps? NexKit Teleprompter is 100% free in your browser. Smooth auto-scroll, Spacebar pause, adjustable speed, and physical mirror mode for glass rigs."*

### Video 4: "How Much Does an AI Agent Actually Cost per Month?"
* **Target Audience:** AI Builders, Indie Hackers, Founders
* **Visual:** Adjusting sliders on `nexkit.dev/tools/ai-agent-cost-planner` showing the live comparative cost matrix across OpenAI, Claude, Gemini, and DeepSeek.
* **Voiceover / Caption:**
  > *"Single-prompt pricing is easy, but how much does an AI Agent doing 4 tool loops cost across 2,500 daily users? Check this out: With Claude 3.5 Sonnet it's \$3,800/mo, but routing loops through Gemini 1.5 Flash drops it to \$140. NexKit calculates your full agent workload in seconds."*

---

## 🚀 Community Launch Templates

### 1. Hacker News (Show HN)
**Title:** `Show HN: NexKit – 100% client-side developer workstation and micro-tools`  
**Body:**
```text
Hey HN,

I was frustrated by how bloated, ad-ridden, and slow simple developer utilities have become. Most websites send your sensitive payloads to a server just to format JSON or inspect JWTs.

So I built NexKit (https://nexkit.dev) — an obsidian-dark, 100% client-side micro-tool workstation:

- NexPipeline: Paste a raw JSON payload and watch it pipe live into TypeScript interfaces and Zod runtime validators on one screen.
- Client-Side PII Redactor: Mask emails, credit cards, and tokens locally before feeding text to LLMs.
- AI Agent Workload Planner: Model daily tool-call loops, prompt cache discounts, and compare OpenAI, Claude, and Gemini pricing.
- Web Teleprompter: Fullscreen auto-scroller with mirror mode for creators.
- Zero server telemetry: All processing runs in browser Web APIs.

Would love feedback on what other daily developer utilities you'd like to see added.
```

### 2. Reddit (r/webdev, r/reactjs, r/SideProject)
**Title:** `I got tired of ad-infested JSON & JWT formatters, so I built a 100% private developer tool hub (nexkit.dev)`  
**Body:**
```text
Hey r/webdev,

Most online developer tools today have 10 popups, tracking scripts, and slow server round-trips for things that should run instantly in the browser.

I built NexKit (https://nexkit.dev) with Next.js 16 and React 19 to solve this:
- Everything runs 100% client-side. No API keys or tokens leave your tab.
- Includes a live tool-chaining pipeline (JSON ➔ TypeScript ➔ Zod).
- cURL to typed Fetch/Axios.
- PII Redactor for AI prompts.
- Fast Command Palette (Cmd + K).

It's completely free to use. Let me know what tools are missing that you use daily!
```

---

## 🔍 Google Search Console & Core Web Vitals Checklist

1. **Verify Domain in Search Console:**
   - Add DNS TXT record or HTML verification tag from Google Search Console.
2. **Submit Sitemap:**
   - Submit `https://nexkit.dev/sitemap.xml` directly in Search Console.
3. **Core Web Vitals Target:**
   - LCP (Largest Contentful Paint) < 2.5s ✅ (Static prerendered HTML)
   - INP (Interaction to Next Paint) < 200ms ✅ (Pure client-side state)
   - CLS (Cumulative Layout Shift) < 0.1 ✅ (Fixed layout containers)
