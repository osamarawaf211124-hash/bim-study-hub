import { connectLambda, getStore } from "@netlify/blobs";

const H = { "content-type": "application/json", "cache-control": "no-store" };
const reply = (o, s = 200) => ({ statusCode: s, headers: H, body: JSON.stringify(o) });

async function count(store) {
  let n = 0, cursor;
  do {
    const r = await store.list({ cursor, paginate: false });
    n += r.blobs.length;
    cursor = r.cursor;
  } while (cursor);
  return n;
}

export const handler = async (event) => {
  connectLambda(event);
  const store = getStore("visitors");
  if (event.httpMethod === "POST") {
    let id = "";
    try { id = String(JSON.parse(event.body || "{}").id || ""); } catch {}
    // anonymous random id created in the visitor's browser; no IP is read or stored
    if (/^[a-z0-9-]{16,64}$/i.test(id)) {
      const exists = await store.get("v-" + id);
      if (exists === null) await store.set("v-" + id, "1");
    }
  }
  return reply({ count: await count(store) });
};
