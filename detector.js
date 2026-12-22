// Finds sentences that contain common "fine print" wording.
// No internet, no tracking: it only looks at the text it is given.

const RULES = [
  {
    label: "Auto-renewal",
    pattern: /auto(matically|matic)?[\s-]*renew|renews? automatically|recurring (charge|payment|billing)|until (you )?cancel/i,
  },
  {
    label: "Free trial turns paid",
    pattern: /(after|when|once) (the|your) (free )?trial( period)?( ends| expires)?,?.{0,60}(charge|bill|pay|\$)|trial.{0,40}(converts?|becomes?).{0,20}paid/i,
  },
  {
    label: "Extra fee",
    pattern: /(service|processing|convenience|booking|cancellation|termination|activation|restocking|resort) fees?/i,
  },
  {
    label: "Hard to cancel or refund",
    pattern: /non-?refundable|no refunds?|(must|need to|have to) (call|write|mail|contact).{0,40}cancel|cancel.{0,40}(at least )?\d+ (hours|days) (before|prior)/i,
  },
  {
    label: "Price can change",
    pattern: /(prices?|rates?|fees?) (may|can|will|are subject to) (change|increase)|(introductory|promotional) (price|rate)/i,
  },
];

function splitSentences(text) {
  return text
    .split(/\n+|(?<=[.!?])\s+/)
    .map((sentence) => sentence.replace(/\s+/g, " ").trim())
    .filter((sentence) => sentence.length > 0);
}

function findFinePrint(text) {
  const results = [];
  const seen = new Set();

  for (const sentence of splitSentences(text)) {
    for (const rule of RULES) {
      const key = rule.label + sentence;
      if (rule.pattern.test(sentence) && !seen.has(key)) {
        seen.add(key);
        results.push({ label: rule.label, sentence: sentence.slice(0, 300) });
      }
    }
  }
  return results;
}

// Lets the Node tests import this file. Browsers skip it.
if (typeof module !== "undefined") {
  module.exports = { findFinePrint };
}
