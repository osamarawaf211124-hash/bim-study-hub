import { getStore } from "@netlify/blobs";
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
async function count(store) {
  let n = 0, cursor;
  do {
    const r = await store.list({ cursor, paginate: false });
    n += r.blobs.length; cursor = r.cursor;
  } while (cursor);
  return n;
}
export default async (req) => {
  const store = getStore("visitors");
  if (req.method === "POST") {
    let id = "";
    try { id = String((await req.json()).id || ""); } catch {}
    // random anonymous id made in the visitor's browser; no IP is read or stored
    if (/^[a-z0-9-]{16,64}$/i.test(id)) {
      const exists = await store.get("v-" + id);
      if (exists === null) await store.set("v-" + id, "1");
    }
  }
  return json({ count: await count(store) });
};
export const config = { path: "/api/visit" };
