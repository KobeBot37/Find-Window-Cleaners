"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/** Short, stable labels only — no full URLs, no user data. */
const AI_HOSTS: { host: string; label: string }[] = [
  { host: "chatgpt.com", label: "chatgpt.com" },
  { host: "chat.openai.com", label: "chatgpt.com" },
  { host: "perplexity.ai", label: "perplexity.ai" },
  { host: "gemini.google.com", label: "gemini.google.com" },
  { host: "copilot.microsoft.com", label: "copilot.microsoft.com" },
  { host: "claude.ai", label: "claude.ai" },
  { host: "grok.com", label: "grok.com" },
  { host: "you.com", label: "you.com" },
  { host: "phind.com", label: "phind.com" },
];

const UTM_TO_LABEL: Record<string, string> = {
  chatgpt: "chatgpt.com",
  "chatgpt.com": "chatgpt.com",
  openai: "chatgpt.com",
  perplexity: "perplexity.ai",
  "perplexity.ai": "perplexity.ai",
  gemini: "gemini.google.com",
  "gemini.google.com": "gemini.google.com",
  copilot: "copilot.microsoft.com",
  "copilot.microsoft.com": "copilot.microsoft.com",
  claude: "claude.ai",
  "claude.ai": "claude.ai",
  grok: "grok.com",
  "grok.com": "grok.com",
};

function labelFromHost(hostname: string): string | null {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  for (const { host: known, label } of AI_HOSTS) {
    if (host === known || host.endsWith("." + known)) return label;
  }
  return null;
}

function labelFromUtm(raw: string): string | null {
  const value = raw.toLowerCase().trim();
  if (!value) return null;
  if (UTM_TO_LABEL[value]) return UTM_TO_LABEL[value];
  try {
    const host = value.includes("://") ? new URL(value).hostname : value;
    return labelFromHost(host);
  } catch {
    return null;
  }
}

function labelFromReferrer(referrer: string): string | null {
  if (!referrer) return null;
  try {
    return labelFromHost(new URL(referrer).hostname);
  } catch {
    return null;
  }
}

const SESSION_KEY = "ai_referral_tracked";

/**
 * Tags a visit that arrived from a known AI search tool.
 * Fires at most once per browser session. Stores only a short source label.
 */
export function AiReferralTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      // sessionStorage can be blocked; still try to record the first view.
    }

    const params = new URLSearchParams(window.location.search);
    const source =
      labelFromUtm(params.get("utm_source") || "") ||
      labelFromReferrer(document.referrer);
    if (!source) return;

    track("ai_referral", { source });
    try {
      sessionStorage.setItem(SESSION_KEY, source);
    } catch {
      // ignore
    }
  }, []);

  return null;
}
