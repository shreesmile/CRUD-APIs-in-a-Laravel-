const OpenAI = require("openai");

async function rewriteArticle(original, refs) {
  const client = new OpenAI({ apiKey: process.env.OPENAI_KEY });

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `
Rewrite the article with better SEO and formatting.
References:
${refs.map(r => r.content).join("\n")}
Original Article:
${original}
        `
      }
    ]
  });

  return response.choices[0].message.content;
}

module.exports = { rewriteArticle };
