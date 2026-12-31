import { isIP } from "node:net";
const history = new Map<string, { until: number; count: number }>();
export function limited(key: string, max: number, now = Date.now()) {
  for (const [k, v] of history) if (v.until <= now) history.delete(k);
  const bucket = history.get(key) || { until: now + 60000, count: 0 };
  if (history.size >= 10000 && !history.has(key)) return true;
  history.set(key, bucket);
  return ++bucket.count > max;
}
export async function body(req: Request, route: string, max: number) {
  const ip = process.env.VERCEL ? req.headers.get("x-real-ip") || "" : "";
  if (limited(route + (isIP(ip) ? ip : "shared"), max))
    return Response.json(
      { message: "Please wait a minute before retrying." },
      { status: 429 },
    );
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    !req.body
  )
    return null;
  const reader = req.body.getReader(),
    decoder = new TextDecoder();
  let data = "",
    bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 20000) {
        await reader.cancel();
        return null;
      }
      data += decoder.decode(value, { stream: true });
    }
    return JSON.parse(data + decoder.decode());
  } catch {
    return null;
  }
}
