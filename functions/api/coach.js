
export async function onRequestPost({ request, env }) {
  const key = env.GEMINI_API_KEY;

  if (!key) {
    return Response.json(
      { error: "AI coach is not configured. Add GEMINI_API_KEY in Cloudflare settings." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const question = String(body.question || "").trim().slice(0, 2000);
    const language = body.language === "ar" ? "Arabic" : "English";

    if (!question) {
      return Response.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": key
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: `You are Royale Academy, a helpful Clash Royale strategy coach. Answer in ${language}. Give practical, concise advice. Do not claim to know live balance changes, current meta rankings, or exact card stats unless the user provides them. Clearly distinguish general strategy from verified current-game data. Never claim to access the user's game account.`
            }]
          },
          contents: [{
            role: "user",
            parts: [{ text: question }]
          }],
          generationConfig: {
            maxOutputTokens: 650,
            temperature: 0.7
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || "Gemini AI request failed." },
        { status: response.status }
      );
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("\n")
      .trim();

    return Response.json({
      answer: answer || "No response was returned."
    });

  } catch (error) {
    return Response.json(
      { error: "Could not complete the AI request." },
      { status: 502 }
    );
  }
}
