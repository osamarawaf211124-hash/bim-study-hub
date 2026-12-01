import { connectLambda, getStore } from "@netlify/blobs";

const H = { "content-type": "application/json", "cache-control": "no-store" };
const reply = (o, s = 200) => ({ statusCode: s, headers: H, body: JSON.stringify(o) });
const clean = (s, n) => String(s || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

async function all(store) {
  const { blobs } = await store.list();
  const items = await Promise.all(blobs.map(b => store.get(b.key, { type: "json" })));
  return items.filter(Boolean).sort((a, b) => b.t - a.t).slice(0, 100);
}

export const handler = async (event) => {
  connectLambda(event);
  const store = getStore("comments");
  const m = event.httpMethod;
  if (m === "GET") return reply({ comments: await all(store) });
  if (m === "POST") {
    let b = {};
    try { b = JSON.parse(event.body || "{}"); } catch { return reply({ error: "bad" }, 400); }
    if (b.website) return reply({ ok: true });              // honeypot for bots
    const text = clean(b.text, 600), name = clean(b.name, 60) || "زائر";
    if (text.length < 3) return reply({ error: "short" }, 400);
    const t = Date.now();
    const id = t + "-" + Math.random().toString(36).slice(2, 8);
    await store.setJSON(id, { id, name, text, t });
    return reply({ ok: true });
  }
  if (m === "DELETE") {                                      // owner only: needs ADMIN_KEY in Netlify
    const key = (event.headers["x-admin-key"] || "");
    if (!process.env.ADMIN_KEY || key !== process.env.ADMIN_KEY) return reply({ error: "forbidden" }, 403);
    const id = (event.queryStringParameters || {}).id || "";
    if (id) await store.delete(id);
    return reply({ ok: true });
  }
  return reply({ error: "method" }, 405);
};
