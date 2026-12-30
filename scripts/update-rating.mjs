// Fetches the public Zomato listing and updates src/lib/rating.json only
// when a confident aggregate rating and rating count are found.
// On any failure it keeps the existing value and exits successfully.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ZOMATO_URL =
  "https://www.zomato.com/mumbai/craviston-gokuldham/order";
const ratingPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "lib",
  "rating.json"
);

function valid(rating, count) {
  return (
    Number.isFinite(rating) &&
    rating >= 1 &&
    rating <= 5 &&
    Number.isInteger(count) &&
    count > 0 &&
    count < 1000000
  );
}

function parseRating(html) {
  const candidates = [];

  // JSON-LD aggregateRating blocks.
  const ldBlocks = html.match(
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  );
  if (ldBlocks) {
    for (const block of ldBlocks) {
      const jsonText = block.replace(/<[^>]+>/g, "").trim();
      try {
        const parsed = JSON.parse(jsonText);
        const items = Array.isArray(parsed) ? parsed : [parsed];
        for (const item of items) {
          const agg = item && item.aggregateRating;
          if (agg) {
            candidates.push({
              rating: Number(agg.ratingValue),
              count: Number(agg.ratingCount || agg.reviewCount),
            });
          }
        }
      } catch {
        // Ignore malformed blocks and try the patterns below.
      }
    }
  }

  // Zomato embedded state fields, delivery rating first.
  const patterns = [
    /"delivery"\s*:\s*\{[^{}]*?"aggregate_rating"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?[^{}]*?"rating_count"\s*:\s*"?([0-9]+)"?/,
    /"aggregate_rating"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?\s*,\s*"rating_count"\s*:\s*"?([0-9]+)"?/,
    /"rating_count"\s*:\s*"?([0-9]+)"?\s*,\s*"aggregate_rating"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?/,
    /"aggregateRating"\s*:\s*\{[^{}]*?"ratingValue"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?[^{}]*?"ratingCount"\s*:\s*"?([0-9]+)"?/,
  ];
  patterns.forEach((pattern, index) => {
    const match = html.match(pattern);
    if (!match) return;
    if (index === 2) {
      candidates.push({ rating: Number(match[2]), count: Number(match[1]) });
    } else {
      candidates.push({ rating: Number(match[1]), count: Number(match[2]) });
    }
  });

  // Visible rating text near the delivery rating label.
  const visible = html.match(
    /([0-9](?:\.[0-9])?)\s*(?:★|stars?)?\s*\(?\s*([0-9]+)\s+(?:delivery\s+)?ratings?/i
  );
  if (visible) {
    candidates.push({ rating: Number(visible[1]), count: Number(visible[2]) });
  }

  for (const candidate of candidates) {
    if (valid(candidate.rating, candidate.count)) {
      return {
        rating: Math.round(candidate.rating * 10) / 10,
        count: candidate.count,
      };
    }
  }
  return null;
}

async function main() {
  let current = { rating: 3.8, count: 11 };
  try {
    current = JSON.parse(await readFile(ratingPath, "utf8"));
  } catch {
    // Keep the seeded fallback above.
  }

  let html = "";
  try {
    const response = await fetch(ZOMATO_URL, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
        accept: "text/html,application/xhtml+xml",
        "accept-language": "en-IN,en;q=0.9",
      },
      redirect: "follow",
    });
    if (!response.ok) {
      console.log(`Zomato fetch returned ${response.status}. Keeping ${current.rating} from ${current.count} ratings.`);
      return;
    }
    html = await response.text();
  } catch (error) {
    console.log(`Zomato fetch failed (${error.message}). Keeping ${current.rating} from ${current.count} ratings.`);
    return;
  }

  const found = parseRating(html);
  if (!found) {
    console.log(`No confident rating found. Keeping ${current.rating} from ${current.count} ratings.`);
    return;
  }

  if (found.rating === current.rating && found.count === current.count) {
    console.log(`Rating unchanged at ${found.rating} from ${found.count} ratings.`);
    return;
  }

  await writeFile(
    ratingPath,
    JSON.stringify({ rating: found.rating, count: found.count }, null, 2) + "\n",
    "utf8"
  );
  console.log(`Rating updated to ${found.rating} from ${found.count} ratings.`);
}

main().catch((error) => {
  console.log(`Rating update skipped: ${error.message}`);
});
