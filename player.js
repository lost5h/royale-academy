export async function onRequestGet({ request, env }) {
  const token = env.CLASH_ROYALE_API_TOKEN;
  if (!token) {
    return Response.json({ error: "Player lookup is not configured. Add CLASH_ROYALE_API_TOKEN in Cloudflare Pages settings." }, { status: 503 });
  }

  const url = new URL(request.url);
  const rawTag = (url.searchParams.get("tag") || "").trim().replace(/^#/, "");
  if (!rawTag || !/^[0289PYLQGRJCUV]+$/i.test(rawTag)) {
    return Response.json({ error: "Invalid player tag. Check the tag and try again." }, { status: 400 });
  }

  try {
    const tag = encodeURIComponent("#" + rawTag.toUpperCase());
    const upstream = await fetch(`https://api.clashroyale.com/v1/players/${tag}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" }
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      return Response.json({ error: data.message || "Clash Royale API request failed." }, { status: upstream.status });
    }
    return Response.json(data, { headers: { "Cache-Control": "public, max-age=60" } });
  } catch {
    return Response.json({ error: "Could not reach the Clash Royale API." }, { status: 502 });
  }
}
