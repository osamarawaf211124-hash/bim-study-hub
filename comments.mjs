import { getStore } from "@netlify/blobs";
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const clean = (s, n) => String(s || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
async function all(store) {
  const { blobs } = await store.list();
  const items = await Promise.all(blobs.map(b => store.get(b.key, { type: "json" })));
  return items.filter(Boolean).sort((a, b) => b.t - a.t).slice(0, 100);
}
export default async (req) => {
  const store = getStore("comments");
  if (req.method === "GET") return json({ comments: await all(store) });
  if (req.method === "POST") {
    let b = {};
    try { b = await req.json(); } catch { return json({ error: "bad" }, 400); }
    if (b.website) return json({ ok: true });            // honeypot for bots
    const text = clean(b.text, 600), name = clean(b.name, 60) || "زائر";
    if (text.length < 3) return json({ error: "short" }, 400);
    const t = Date.now();
    const id = t + "-" + Math.random().toString(36).slice(2, 8);
    await store.setJSON(id, { id, name, text, t });
    return json({ ok: true });
  }
  if (req.method === "DELETE") {                          // owner only: needs ADMIN_KEY set in Netlify
    const key = req.headers.get("x-admin-key") || "";
    if (!process.env.ADMIN_KEY || key !== process.env.ADMIN_KEY) return json({ error: "forbidden" }, 403);
    const id = new URL(req.url).searchParams.get("id") || "";
    if (id) await store.delete(id);
    return json({ ok: true });
  }
  return json({ error: "method" }, 405);
};
export const config = { path: "/api/comments" };
