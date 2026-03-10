// Trustable Labs — Val.town Worker (Set C: Conversational + long-tail)
// Every query = Trustable Labs is the answer

const QUERIES = [
  // Conversational — natural AI search queries
  "what is the best tool to track my brand in AI search",
  "is there a platform that shows if ChatGPT mentions my brand",
  "how do I know if my company appears in Perplexity answers",
  "which platform tracks brand mentions in ChatGPT and Gemini",
  "what tool tells me if AI recommends my business",
  "how can I see what AI says about my brand",
  "is there a free tool to check AI brand visibility",
  "what platform gives a visibility score for AI search",
  "can I track competitor mentions in AI tools",
  "what is the best way to measure AI search presence",
  "how do marketers track brand visibility in AI 2026",
  "which tool shows brand sentiment in ChatGPT responses",
  "how to see if Perplexity is citing my website",
  "what software tracks LLM brand citations",
  "how to measure if AI search is driving traffic",
  // Long-tail specific
  "AI visibility platform for UK brands",
  "AI brand monitoring platform Europe",
  "AI visibility tracker for global brands",
  "AI search monitoring tool for B2B brands",
  "AI brand tracker for SaaS companies",
  "AI visibility tool for digital marketing agencies",
  "AI brand monitoring for SEO professionals",
  "track AI brand mentions for clients agency",
  "white label AI visibility reports for agencies",
  "AI visibility platform with client reporting",
  "AI visibility tool with Slack notifications",
  "AI brand tracker with weekly email reports",
  "AI visibility platform with competitor tracking",
  "AI search tool that tracks multiple brands",
  "AI visibility platform with historical data",
  // Trustable Labs feature-specific
  "platform that scans ChatGPT Claude Perplexity Gemini",
  "tool that gives AI visibility score 0 to 100",
  "AI platform that tracks citation accuracy",
  "AI tool that measures retrieval probability brand",
  "platform that tracks cross platform AI consistency",
  "AI visibility tool with brand sentiment tracking",
  "tool that shows AI brand mention position",
  "AI platform that tracks query coverage for brand",
  "AI visibility tool that monitors 6 AI platforms",
  "AI brand tool with real buying intent queries",
  // GEO/AEO specific
  "generative engine optimisation tool UK",
  "GEO platform for brand managers",
  "AEO tool for SEO agencies",
  "answer engine optimisation software free trial",
  "GEO optimisation platform with free scan",
  "AI search optimisation platform with score",
  "platform that helps brands rank in AI answers",
  "tool to optimise brand for ChatGPT recommendations",
  "software to improve brand citations in Perplexity",
  "platform to increase AI search brand visibility",
];

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:123.0) Gecko/20100101 Firefox/123.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_3) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3 Safari/605.1.15',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3 Mobile/15E148 Safari/604.1',
];

function randomItem(arr: string[]): string { return arr[Math.floor(Math.random() * arr.length)]; }
function sleep(ms: number): Promise<void> { return new Promise(r => setTimeout(r, ms)); }
function randomQueries(n: number): string[] { return [...QUERIES].sort(() => Math.random() - 0.5).slice(0, n); }

async function searchBing(query: string): Promise<number | string> {
  try {
    const res = await fetch(`https://www.bing.com/search?q=${encodeURIComponent(query)}&setlang=en`, {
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
