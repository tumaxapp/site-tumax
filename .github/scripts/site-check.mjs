// Weekly check of tumaxapp.com. Posts a summary to Discord.
// Without DISCORD_WEBHOOK_URL it only prints the message (for local tests).
import tls from "node:tls";

const SITE = "https://tumaxapp.com";
const PAGES = [
  { path: "/", name: "Home", mustContain: "TuMax" },
  { path: "/politica-de-privacidad", name: "Privacy policy", mustContain: "Privacy" },
  { path: "/terminos-de-uso", name: "Terms of use", mustContain: "TuMax" },
  { path: "/eliminar-cuenta", name: "Delete account", mustContain: "TuMax" },
  { path: "/health.json", name: "Health file", mustContain: "healthy" },
];
const STORE_LINKS = [
  { url: "https://apps.apple.com/app/id6782212658", name: "App Store page" },
  {
    url: "https://play.google.com/store/apps/details?id=com.tumaxapp.tumax",
    name: "Google Play page",
  },
];
const SLOW_MS = 3000;
const CERT_WARN_DAYS = 21;
const RETRIES = 3;
const TIMEOUT_MS = 15000;
const USER_AGENT = "Mozilla/5.0 (TuMax weekly site check)";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Fetches a URL with retries. Returns { status, ms, body } or { error }. */
async function fetchWithRetry(url) {
  let last = { error: "no attempt" };
  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    const started = Date.now();
    try {
      const res = await fetch(url, {
        redirect: "follow",
        headers: { "user-agent": USER_AGENT },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const body = await res.text();
      last = { status: res.status, ms: Date.now() - started, body };
      if (res.ok) return last;
    } catch (err) {
      last = { error: err.message };
    }
    if (attempt < RETRIES) await sleep(5000);
  }
  return last;
}

async function checkPage({ path, name, mustContain }) {
  const r = await fetchWithRetry(SITE + path);
  if (r.error) return { ok: false, line: `${name}: can't be reached (${r.error})` };
  if (r.status !== 200) return { ok: false, line: `${name}: error ${r.status}` };
  if (!r.body.includes(mustContain)) {
    return { ok: false, line: `${name}: loads, but its content looks wrong` };
  }
  const secs = (r.ms / 1000).toFixed(1);
  if (r.ms > SLOW_MS) return { ok: false, line: `${name}: slow (${secs}s)` };
  return { ok: true, line: `${name}: OK (${secs}s)` };
}

async function checkStoreLink({ url, name }) {
  const r = await fetchWithRetry(url);
  if (r.error) return { ok: false, line: `${name}: can't be reached (${r.error})` };
  if (r.status !== 200) return { ok: false, line: `${name}: error ${r.status}` };
  return { ok: true, line: `${name}: OK` };
}

/** Reads the site's security certificate and reports days until it expires. */
function checkCertificate() {
  const host = new URL(SITE).hostname;
  return new Promise((resolve) => {
    const socket = tls.connect({ host, port: 443, servername: host }, () => {
      const cert = socket.getPeerCertificate();
      socket.end();
      const days = Math.floor((new Date(cert.valid_to) - Date.now()) / 86400000);
      resolve(
        days < CERT_WARN_DAYS
          ? { ok: false, line: `Security certificate: expires in ${days} days` }
          : { ok: true, line: `Security certificate: OK (${days} days left)` },
      );
    });
    socket.setTimeout(TIMEOUT_MS, () => {
      socket.destroy();
      resolve({ ok: false, line: "Security certificate: couldn't be checked (timeout)" });
    });
    socket.on("error", (err) =>
      resolve({ ok: false, line: `Security certificate: couldn't be checked (${err.message})` }),
    );
  });
}

function buildMessage(results) {
  const problems = results.filter((r) => !r.ok);
  const allOk = problems.length === 0;
  const lines = results.map((r) => `${r.ok ? "✅" : "❌"} ${r.line}`);
  return {
    username: "TuMax Site Check",
    embeds: [
      {
        title: allOk
          ? "✅ tumaxapp.com: everything works"
          : `⚠️ tumaxapp.com: ${problems.length} problem${problems.length > 1 ? "s" : ""} found`,
        url: SITE,
        description: lines.join("\n"),
        color: allOk ? 0x2ecc71 : 0xe74c3c,
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

async function main() {
  const results = [
    ...(await Promise.all(PAGES.map(checkPage))),
    ...(await Promise.all(STORE_LINKS.map(checkStoreLink))),
    await checkCertificate(),
  ];
  const message = buildMessage(results);
  console.log(message.embeds[0].title);
  console.log(message.embeds[0].description);

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    console.log("\nNo DISCORD_WEBHOOK_URL set: message not sent.");
    return;
  }
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(message),
  });
  if (!res.ok) {
    console.error(`Discord rejected the message: ${res.status}`);
    process.exit(1);
  }
  console.log("\nSent to Discord.");
}

main().catch((err) => {
  console.error("Site check crashed:", err);
  process.exit(1);
});
