// Fetches full daily close history for every coin in lib/coins.ts from Binance's
// public market-data API (no key) and writes public/prices/<slug>.json as
// [[unixSeconds, closeUsd], ...]. Run by .github/workflows/update-prices.yml.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const API = "https://data-api.binance.vision/api/v3/klines";
const DAY = 86400000;
const OUT = new URL("../public/prices/", import.meta.url);

const src = readFileSync(new URL("../lib/coins.ts", import.meta.url), "utf8");
const coins = [...src.matchAll(/slug: "([^"]+)".*?binance: "([^"]+)"/g)].map((m) => ({ slug: m[1], pair: m[2] }));
if (!coins.length) throw new Error("No coins parsed from lib/coins.ts");

mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function history(pair) {
  const rows = [];
  let start = Date.UTC(2017, 0, 1);
  for (;;) {
    const res = await fetch(`${API}?symbol=${pair}&interval=1d&limit=1000&startTime=${start}`);
    if (!res.ok) throw new Error(`${pair}: HTTP ${res.status} ${await res.text()}`);
    const batch = await res.json();
    if (!batch.length) break;
    for (const k of batch) rows.push([Math.floor(k[0] / 1000), +parseFloat(k[4]).toPrecision(8)]);
    if (batch.length < 1000) break;
    start = batch[batch.length - 1][0] + DAY;
    await sleep(300);
  }
  // drop today's still-open candle
  const todayStart = Math.floor(Date.now() / DAY) * 86400;
  return rows.filter((r) => r[0] < todayStart);
}

let failed = 0;
for (const c of coins) {
  try {
    const rows = await history(c.pair);
    if (rows.length < 30) throw new Error(`only ${rows.length} rows`);
    writeFileSync(new URL(`${c.slug}.json`, OUT), JSON.stringify(rows));
    console.log(`${c.slug}: ${rows.length} days`);
  } catch (e) {
    failed++;
    console.error(`FAILED ${c.slug}: ${e.message}`); // keep previous file
  }
  await sleep(300);
}
if (failed === coins.length) process.exit(1);
