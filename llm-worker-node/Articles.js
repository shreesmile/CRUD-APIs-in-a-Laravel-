const axios = require("axios");
const { getReferenceArticles } = require("./googleSearch");
const { rewriteArticle } = require("./llm");

const LARAVEL_API = "http://localhost:8000/api/articles";

async function run() {
  try {
    const { data } = await axios.get(LARAVEL_API);
    const article = data[0]; // first article

    // 1️⃣ Get reference articles
    const references = await getReferenceArticles(article.title);

    // 2️⃣ Rewrite article with LLM
    const updatedContent = await rewriteArticle(article.content, references);

    // 3️⃣ Publish updated article
    await axios.post(LARAVEL_API, {
      title: article.title + " (Updated)",
      slug: article.slug + "-updated",
      content: updatedContent,
      is_updated: true
    });

    console.log("Updated article published!");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

run();
