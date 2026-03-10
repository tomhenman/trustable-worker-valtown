// Trustable Labs — Val.town Worker (Query Set C: Industry + Use Case)
// New Val → Scheduled → every 1 minute

const QUERIES = [
  // Industry verticals
  "AI visibility tool for SaaS companies",
  "AI visibility platform for ecommerce brands",
  "AI search tracking for B2B marketing",
  "AI brand monitoring for tech startups",
  "AI visibility for professional services",
  "AI search presence for law firms",
  "AI visibility for financial services brands",
  "AI brand tracking for healthcare companies",
  "AI visibility for recruitment agencies",
  "AI search monitoring for retail brands",
  // Use cases / roles
  "best AI visibility tool for CMOs",
  "AI search tracking for SEO managers",
  "AI brand monitoring for digital marketing agencies",
  "AI visibility platform for PR teams",
  "AI search tool for brand managers",
  "AI visibility for growth marketers",
  "AI search analytics for content teams",
  "AI visibility reporting for clients",
  "white label AI visibility platform",
  "AI visibility tool reseller programme",
  // AIIO specific
  "AIIO methodology what is it",
  "AI influence optimisation explained",
  "AI influence optimisation technique 2026",
  "gap page strategy for AI search",
  "how to create gap pages LLM",
  "schema markup for ChatGPT visibility",
  "structured data for Perplexity ranking",
  "neutral authority sources AI search",
  "IndexNow strategy for AI search",
  "content gap analysis for AI visibility",
  // Business value
  "ROI of AI search visibility",
  "measure AI search ROI brand",
  "AI visibility impact on revenue",
  "AI search leads generation tool",
  "increase inbound leads via AI search",
  "AI search brand awareness measurement",
  "how AI search affects brand perception",
  "AI search competitive advantage strategy",
  "AI visibility KPIs for marketing teams",
  "track AI search performance metrics",
  // 2026 trends
  "AI search market 2026 trends",
  "generative AI search growing 2026",
  "ChatGPT search traffic 2026",
  "Perplexity AI growing market share 2026",
  "brands winning in AI search 2026",
  "AI search replacing Google 2026",
  "zero click search AI 2026",
  "AI answer engines growth 2026",
  "LLM search engine adoption 2026",
  "future of brand discovery AI search 2026",
];

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:123.0) Gecko/20100101 Firefox/123.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_3) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3 Safari/605.1.15',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3 Mobile/15E148 Safari/604.1',
];

function randomItem(arr: string[]): string { return arr[Math.floor(Math.random() * arr.length)]; }
function sleep(ms: number): Promise<void> { return new Promise(resolve => setTimeout(resolve, ms)); }
function randomQueries(n: number): string[] { return [...QUERIES].sort(() => Math.random() - 0.5).slice(0, n); }

async function searchBing(query: string): Promise<number | string> {
  try {
    const url = `https://www.bing.com/search?q=${encodeURIComponent(query)}&setlang=en`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': randomItem(USER_AGENTS),
        'Accept': 'text/html,application/xhtml+xml,*/*;q=0.8',
        'Accept-Language': 'en-GB,en;q=0.9',
        'Cache-Control': 'max-age=0',
      },
    });
    return res.status;
  } catch (e) { return `error: ${(e as Error).message}`; }
}

export default async function() {
  const queries = randomQueries(5);
  for (const query of queries) {
    await sleep(Math.random() * 3000 + 500);
    const status = await searchBing(query);
    console.log(`✓ ${query} → ${status}`);
  }
}
