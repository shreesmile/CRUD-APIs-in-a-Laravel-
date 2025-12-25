const axios = require("axios");
const cheerio = require("cheerio");


async function getReferenceArticles(query) {
  return [
    { title: "Ref 1", content: "SEO styled article content 1" },
    { title: "Ref 2", content: "SEO styled article content 2" }
  ];
}

module.exports = { getReferenceArticles };