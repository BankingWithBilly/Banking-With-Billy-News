// Repository address, news desks and naming shared by the GitHub publishers.
export const GITHUB_OWNER = process.env.GITHUB_ARTICLE_OWNER?.trim() || "BankingWithBilly";
export const GITHUB_REPO = process.env.GITHUB_ARTICLE_REPO?.trim() || "Banking-With-Billy-News";
export const GITHUB_BRANCH = process.env.GITHUB_ARTICLE_BRANCH?.trim() || "main";

export const NEWS_DESK_META = {
  markets: {
    label: "Markets",
    description: "Broad market indices, sector rotation, futures, bonds, and global market moves.",
  },
  stocks: {
    label: "Stocks",
    description: "Individual equities, earnings, price action, technical setups, and stock reports.",
  },
  crypto: {
    label: "Crypto",
    description: "Bitcoin, Ethereum, digital assets, blockchain infrastructure, and crypto markets.",
  },
  economy: {
    label: "Economy",
    description: "Macroeconomic data, central banks, inflation, jobs, GDP, and fiscal policy.",
  },
  ai: {
    label: "AI",
    description: "Artificial intelligence breakthroughs, chips, cloud infrastructure, and AI market leaders.",
  },
  "quantum-computing": {
    label: "Quantum Computing",
    description: "Quantum hardware, algorithms, post-quantum cryptography, and quantum industry news.",
  },
  banking: {
    label: "Banking",
    description: "Commercial banking, fintech, credit markets, lending, and financial institutions.",
  },
  "breaking-news": {
    label: "Breaking News",
    description: "High-priority developing stories and rapid market alerts.",
  },
  "daily-recaps": {
    label: "Daily Recaps",
    description: "End-of-day summaries, market wraps, and daily broadcast digests.",
  },
};

export function slugifyTitle(title, maxLength = 64) {
  const slug = String(title ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/^-+|-+$/gu, "")
    .slice(0, maxLength)
    .replace(/-+$/gu, "");
  return slug || "story";
}

export function classifyNewsCategory({ text, channelName = "bwb-news-tv" }) {
  const sample = String(text ?? "").toLowerCase();
  if (/\b(daily recap|market wrap|closing bell|end[- ]of[- ]day|weekly wrap)\b/u.test(sample)) {
    return "daily-recaps";
  }
  if (/\b(quantum computing|quantum computer|qubit|qubits|ionq|rigetti|d-wave|post-quantum)\b/u.test(sample)) {
    return "quantum-computing";
  }
  if (/\b(bitcoin|btc|ethereum|eth|crypto|cryptocurrency|solana|blockchain|stablecoin|coinbase|binance)\b/u.test(sample)) {
    return "crypto";
  }
  if (/\b(artificial intelligence|\bai\b|openai|anthropic|llm|machine learning|neural network|nvidia ai|generative ai)\b/u.test(sample)) {
    return "ai";
  }
  if (/\b(jpmorgan|goldman sachs|wells fargo|bank of america|citigroup|fdic|credit union|banking|lending|regional bank|commercial bank)\b/u.test(sample)) {
    return "banking";
  }
  if (/\b(federal reserve|\bfed\b|inflation|\bcpi\b|\bpce\b|\bgdp\b|jobs report|nonfarm payroll|unemployment|interest rate|treasury yield|tariff|recession|economy|economic)\b/u.test(sample)) {
    return "economy";
  }
  if (/\b(breaking|just in|urgent|developing story|flash alert)\b/u.test(sample)) {
    return "breaking-news";
  }
  if (
    channelName === "bwb-stock-report" ||
    /\$[a-z]{1,5}\b|\b(stock|stocks|shares|earnings|eps|guidance|nasdaq|nyse|trading higher|trading lower|ipo)\b/u.test(sample)
  ) {
    return "stocks";
  }
  return "markets";
}
