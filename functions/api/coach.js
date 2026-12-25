export async function onRequestPost({ request, env }) {
  const key = env.OPENAI_API_KEY;
  if (!key) {
    return Response.json({ error: "AI coach is not configured. Add OPENAI_API_KEY in Cloudflare Pages settings." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const question = String(body.question || "").trim().slice(0, 2000);
    const language = body.language === "ar" ? "Arabic" : "English";
    if (!question) return Response.json({ error: "Please enter a question." }, { status: 400 });

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: `You are Royale Academy, a helpful Clash Royale strategy coach. Answer in ${language}. Give practical, concise advice. Do not claim to know live balance changes, current meta rankings, or exact card stats unless the user provides them. Clearly distinguish general strategy from verified current-game data. Never claim to access the user's game account.`,
        input: question,
        max_output_tokens: 650
      })
    });
    const data = await response.json();
    if (!response.ok) {
      return Response.json({ error: data.error?.message || "AI service request failed." }, { status: response.status });
    }
    const answer = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");
    return Response.json({ answer: answer || "No response was returned." });
  } catch {
    return Response.json({ error: "Could not complete the AI request." }, { status: 502 });
  }
}
