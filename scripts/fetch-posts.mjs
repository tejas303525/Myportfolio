// Refreshes src/data/posts.json from Medium before each build.
// If Medium can't be reached, the committed copy is used and the build goes on.
import fs from "node:fs";

const FILE = "src/data/posts.json";
const FEED =
  "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@tejas303525";

function tidy(raw) {
  const title = raw.replace(/\s+/g, " ").trim();
  const stack = title.match(/^PROTOSTAR WALKTHROUGH.*?STACK\W*(\d)$/i);
  if (stack) return `Protostar walkthrough: stack ${stack[1]}`;
  return title.replace(/^NEWS:\s*/, "").replace(" — ", ": ");
}

try {
  const res = await fetch(FEED, {signal: AbortSignal.timeout(15000)});
  const feed = await res.json();
  if (feed.status !== "ok" || !feed.items?.length) throw new Error("no posts");
  const posts = feed.items.map(p => ({
    title: tidy(p.title),
    url: p.link.split("?")[0],
    date: p.pubDate.slice(0, 10)
  }));
  fs.writeFileSync(FILE, JSON.stringify(posts, null, 2) + "\n");
  console.log(`posts: saved ${posts.length} from Medium`);
} catch (err) {
  if (!fs.existsSync(FILE)) throw err;
  console.warn(`posts: keeping the saved copy (${err.message})`);
}
