export async function POST(req) {
  const body = await req.json();

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: body.messages,
      temperature: 0.9
    })
  });

  const data = await response.json();

  return new Response(
    JSON.stringify({ reply: data.choices[0].message.content }),
    { status: 200 }
  );
}
